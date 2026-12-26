import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
	readFileSync,
	mkdirSync,
	realpathSync,
	renameSync,
	statSync,
	writeFileSync
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';
import ts from 'typescript';
import { sdkCatalogPackage, sdkWorkbookReference } from './release-reference/sdk-catalog.mjs';
import { invoiceEmail, smrtWorkbook } from './release-reference/selection.mjs';
import {
	smrtCatalogPackage,
	smrtCatalogPath,
	smrtWorkbookCatalog
} from './release-reference/smrt-catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
const options = {
	target: ts.ScriptTarget.ESNext,
	module: ts.ModuleKind.NodeNext,
	strict: true,
	types: ['node'],
	typeRoots: [path.join(root, 'node_modules/@types')],
	noEmit: true
};

function fail(message) {
	throw new Error(`Release reference: ${message}`);
}

function integrity(lock, name, version) {
	const entry = lock.split('\n').findIndex((line) => line === `  '${name}@${version}':`);
	const found = entry >= 0 && lock.split('\n')[entry + 1]?.match(/integrity: (sha512-[\w+/=]+)/);
	if (!found) fail(`${name}@${version} is missing lockfile integrity`);
	return found[1];
}

function archiveUrl(name, version) {
	return `https://npm.happyvertical.com/${name}/-/${name.split('/').at(-1)}-${version}.tgz`;
}

function resolveRuntime(project, importPath) {
	try {
		const url = execFileSync(
			process.execPath,
			[
				'--input-type=module',
				'--eval',
				'process.stdout.write(import.meta.resolve(process.argv[1]));',
				'--',
				importPath
			],
			{ cwd: project, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
		);
		const file = fileURLToPath(url);
		if (statSync(file).isFile()) return ts.sys.realpath(file);
	} catch {
		fail(`Node runtime export missing or inaccessible for ${importPath}`);
	}
	fail(`Node runtime export is not a file for ${importPath}`);
}

function verifyRuntimeSymbol(runtime, directory, metadata, importPath, symbol) {
	if (!(runtime.endsWith('.mjs') || (runtime.endsWith('.js') && metadata.type === 'module'))) {
		fail(`named Node ESM exports cannot be verified for ${importPath}`);
	}
	// Bind the shipped JavaScript and its local re-exports without executing it
	// or treating a matching declaration as proof of a runtime value.
	const options = {
		allowJs: true,
		noLib: true,
		noDtsResolution: true,
		module: ts.ModuleKind.NodeNext,
		maxNodeModuleJsDepth: Number.POSITIVE_INFINITY,
		types: []
	};
	const host = ts.createCompilerHost(options);
	const fileExists = host.fileExists.bind(host);
	host.fileExists = (file) => file.startsWith(directory + path.sep) && fileExists(file);
	const program = ts.createProgram([runtime], options, host);
	const source = program.getSourceFile(runtime);
	const checker = program.getTypeChecker();
	const moduleSymbol = source && checker.getSymbolAtLocation(source);
	const exported =
		moduleSymbol && checker.getExportsOfModule(moduleSymbol).find((item) => item.name === symbol);
	const target =
		exported &&
		(exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported);
	if (!target?.valueDeclaration || program.getSyntacticDiagnostics().length) {
		fail(`Node entry for ${importPath} has no verifiable named export ${symbol}`);
	}
	const wildcard = program
		.getSourceFiles()
		.some((file) =>
			file.statements.some(
				(statement) =>
					ts.isExportDeclaration(statement) && !statement.exportClause && statement.moduleSpecifier
			)
		);
	if (wildcard) {
		// Link the selected name through relative paths and package self-references.
		// Third-party dependencies remain outside the pinned package evidence.
		const dependencies = {
			...metadata.dependencies,
			...metadata.peerDependencies,
			...metadata.optionalDependencies
		};
		delete dependencies[metadata.name];
		try {
			buildSync({
				stdin: {
					contents: `import { ${JSON.stringify(symbol)} as binding } from ${JSON.stringify(runtime)}; export { binding };`,
					resolveDir: directory
				},
				bundle: true,
				format: 'esm',
				platform: 'node',
				external: Object.keys(dependencies),
				conditions: [],
				write: false,
				logLevel: 'silent'
			});
		} catch (error) {
			fail(
				`Node entry for ${importPath} cannot link ${symbol}: ${error.errors?.[0]?.text ?? error.message}`
			);
		}
	}
}

function readBinding(project, lock, binding) {
	const { importPath, symbol, member } = binding;
	const name = importPath.split('/').slice(0, 2).join('/');
	const siteManifest = json(path.join(project, 'package.json'));
	// TypeScript follows declaration export maps without running package code.
	const issuer = path.join(project, '__release_reference__.mts');
	const resolved = ts.resolveModuleName(
		importPath,
		issuer,
		options,
		ts.sys,
		undefined,
		undefined,
		ts.ModuleKind.ESNext
	).resolvedModule;
	if (!resolved?.packageId || !/\.d\.[cm]?ts$/.test(resolved.resolvedFileName)) {
		fail(`public declaration missing for ${importPath}`);
	}
	const { version } = resolved.packageId;
	const expected = siteManifest.dependencies?.[name] ?? siteManifest.devDependencies?.[name];
	if (resolved.packageId.name !== name || expected !== version) {
		fail(`${name} resolved at ${version}, expected exact pin ${expected}`);
	}
	if (
		name.startsWith('@happyvertical/smrt-') &&
		version !== siteManifest.dependencies['@happyvertical/smrt-core']
	) {
		fail(`${name}@${version} differs from the site's smrt release`);
	}

	const example =
		binding.example ??
		(member
			? `import type { ${symbol} } from '${importPath}';\n\nexport const ${member} = (instance: ${symbol}) => instance.${member}.bind(instance);`
			: `export { ${symbol} } from '${importPath}';`);
	const host = ts.createCompilerHost(options);
	const load = host.getSourceFile.bind(host);
	host.getSourceFile = (file, ...args) =>
		file === issuer
			? ts.createSourceFile(file, example, options.target, true)
			: load(file, ...args);
	const program = ts.createProgram([issuer], options, host);
	const checker = program.getTypeChecker();
	const declaration = program.getSourceFile(resolved.resolvedFileName);
	const moduleSymbol = declaration && checker.getSymbolAtLocation(declaration);
	const exported =
		moduleSymbol && checker.getExportsOfModule(moduleSymbol).find((item) => item.name === symbol);
	if (!exported) fail(`${importPath} no longer exports ${symbol}`);
	const target =
		exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
	const api = member ? checker.getDeclaredTypeOfSymbol(target).getProperty(member) : target;
	const label = member ? `${symbol}.${member}` : symbol;
	if (!api || !api.valueDeclaration) fail(`${importPath} has no callable ${label}`);
	const apiType = checker.getTypeOfSymbolAtLocation(api, api.valueDeclaration);
	const signatures = apiType
		.getCallSignatures()
		.map(
			(signature) =>
				`${member ?? symbol}${checker.signatureToString(signature, undefined, ts.TypeFormatFlags.NoTruncation)}`
		);
	if (!signatures.length) fail(`${importPath} has no callable ${label}`);
	const diagnostics = ts.getPreEmitDiagnostics(program);
	if (diagnostics.length) {
		fail(
			`${label} example failed typechecking: ${diagnostics.map((item) => ts.flattenDiagnosticMessageText(item.messageText, '\n')).join('\n')}`
		);
	}

	let dir = path.dirname(resolved.resolvedFileName);
	while (!ts.sys.fileExists(path.join(dir, 'package.json'))) {
		const parent = path.dirname(dir);
		if (dir === parent) fail(`could not locate package metadata for ${importPath}`);
		dir = parent;
	}
	const packageMetadata = json(path.join(dir, 'package.json'));
	const runtime = resolveRuntime(project, importPath);
	const runtimePath = path.relative(dir, runtime);
	if (path.isAbsolute(runtimePath) || runtimePath.startsWith('..' + path.sep)) {
		fail(`Node runtime export for ${importPath} is outside ${name}`);
	}
	if (packageMetadata.name !== name || packageMetadata.version !== version) {
		fail(`declaration is not from the locked ${name}@${version} package`);
	}
	verifyRuntimeSymbol(runtime, dir, packageMetadata, importPath, symbol);
	const sourcePath = path.relative(dir, api.valueDeclaration.getSourceFile().fileName);
	if (path.isAbsolute(sourcePath) || sourcePath.startsWith('..' + path.sep))
		fail(`declaration for ${label} is outside ${name}`);
	const description = [api, target]
		.map((item) => ts.displayPartsToString(item.getDocumentationComment(checker)))
		.find(Boolean);
	if (!description) fail(`${label} has no released declaration documentation`);
	return {
		label,
		name,
		version,
		importPath,
		artifact: archiveUrl(name, version),
		sourcePath,
		description,
		integrity: integrity(lock, name, version),
		declarationDigest: createHash('sha256')
			.update(readFileSync(path.join(dir, sourcePath)))
			.digest('hex'),
		signatures,
		example
	};
}

export function generate(project = root, selection = invoiceEmail) {
	const lock = readFileSync(path.join(project, 'pnpm-lock.yaml'), 'utf8');
	const { slug, title, intent, bindings, retiredSlugs } = selection;
	const slugs = [slug, ...retiredSlugs];
	if (
		slugs.some((value) => !/^[a-z][a-z0-9-]*$/.test(value)) ||
		new Set(slugs).size !== slugs.length
	) {
		fail('duplicate or invalid reference route');
	}
	if (!bindings.length) fail(`no public bindings selected for ${slug}`);
	return {
		slug,
		title,
		intent,
		retiredSlugs,
		bindings: bindings.map((binding) => readBinding(project, lock, binding))
	};
}

export function generateSmrtWorkbookReference(project = root) {
	const name = smrtCatalogPackage;
	const site = json(path.join(project, 'package.json'));
	const version = site.dependencies?.[name] ?? site.devDependencies?.[name];
	if (!version || version !== site.dependencies?.['@happyvertical/smrt-core']) {
		fail('smrt catalog and the framework must use the same exact pin');
	}
	const lock = readFileSync(path.join(project, 'pnpm-lock.yaml'), 'utf8');
	const lockedIntegrity = integrity(lock, name, version);
	const installed = realpathSync(path.join(project, 'node_modules', name));
	const metadata = json(path.join(installed, 'package.json'));
	if (metadata.name !== name || metadata.version !== version) {
		fail(`smrt catalog package does not match exact pin ${version}`);
	}
	const catalogFile = realpathSync(path.join(installed, smrtCatalogPath));
	if (!catalogFile.startsWith(installed + path.sep))
		fail('smrt catalog is outside the locked package');
	const catalog = smrtWorkbookCatalog(readFileSync(catalogFile), version);
	return {
		...generate(project, smrtWorkbook),
		catalog: { ...catalog, integrity: lockedIntegrity, artifact: archiveUrl(name, version) }
	};
}

function generateSdkReference(project) {
	const name = sdkCatalogPackage;
	const version = json(path.join(project, 'package.json')).devDependencies[name];
	const installed = ts.sys.realpath(path.join(project, 'node_modules', name));
	const metadata = json(path.join(installed, 'package.json'));
	if (!version || metadata.name !== name || metadata.version !== version) {
		fail(`SDK catalog package does not match exact pin ${version}`);
	}
	const catalog = resolveRuntime(project, `${name}/capability-catalog.json`);
	if (!catalog.startsWith(installed + path.sep))
		fail('SDK catalog export is outside the locked package');
	const lock = readFileSync(path.join(project, 'pnpm-lock.yaml'), 'utf8');
	return sdkWorkbookReference(json(catalog), version, integrity(lock, name, version));
}

export function writeReference(output, feed, check = false) {
	const expected = JSON.stringify(feed, null, '\t') + '\n';
	if (check) {
		let actual;
		try {
			actual = readFileSync(output, 'utf8');
		} catch (error) {
			if (error.code !== 'ENOENT') throw error;
		}
		if (actual !== expected)
			fail(`missing or stale ${path.basename(output)}; run pnpm run generate:release-reference`);
		return;
	}
	mkdirSync(path.dirname(output), { recursive: true });
	const temporary = `${output}.${process.pid}.tmp`;
	writeFileSync(temporary, expected);
	renameSync(temporary, output);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
	try {
		const data = path.join(root, 'src/lib/data');
		const check = process.argv.includes('--check');
		const sdk = generateSdkReference(root);
		const smrtWorkbook = generateSmrtWorkbookReference(root);
		writeReference(path.join(data, 'release-reference.generated.json'), generate(), check);
		writeReference(path.join(data, 'sdk-reference.generated.json'), sdk, check);
		writeReference(path.join(data, 'smrt-workbook-reference.generated.json'), smrtWorkbook, check);
	} catch (error) {
		console.error(error.message);
		process.exitCode = 1;
	}
}
