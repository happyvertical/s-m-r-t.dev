import { createHash } from 'node:crypto';

export const sdkCatalogPackage = '@happyvertical/sdk-mcp';

function canonical(value) {
	if (Array.isArray(value)) return value.map(canonical);
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.keys(value)
				.sort()
				.map((key) => [key, canonical(value[key])])
		);
	}
	return value;
}

export function sdkCatalogDigest(payload) {
	return (
		'sha256:' +
		createHash('sha256')
			.update(JSON.stringify(canonical(payload)))
			.digest('hex')
	);
}

export function sdkCatalogBinding(catalog, version, id) {
	if (catalog?.schemaVersion !== 1) throw new Error('Unsupported SDK reference catalog schema');
	const { digest, ...payload } = catalog;
	if (digest !== sdkCatalogDigest(payload))
		throw new Error('SDK reference catalog digest mismatch');
	if (
		catalog.release?.packageName !== sdkCatalogPackage ||
		catalog.release?.version !== version ||
		!/^[a-f\d]{40}$/.test(catalog.release?.revision)
	) {
		throw new Error('SDK reference catalog release does not match the pin');
	}
	if (!Array.isArray(catalog.capabilities) || !Array.isArray(catalog.packages)) {
		throw new Error('Missing SDK packages or capabilities');
	}
	const capability = catalog.capabilities.find((record) => record.id === id);
	if (!capability) throw new Error(`SDK catalog does not verify intent ${id}`);
	const binding = capability.binding;
	const pkg = catalog.packages.find(({ name }) => name === binding?.packageName);
	if (
		!pkg ||
		pkg.version !== version ||
		!pkg.exportPaths?.includes(binding.importPath) ||
		!/^[A-Za-z_$][\w$]*$/.test(binding.symbol)
	) {
		throw new Error(`No verified SDK public binding for ${id}`);
	}
	if (
		binding.member &&
		(!/^[A-Za-z_$][\w$]*$/.test(binding.member) ||
			!['class-instance', 'awaited-factory-result'].includes(binding.memberAccess))
	) {
		throw new Error(`Unsupported SDK binding access for ${id}`);
	}
	return {
		binding,
		version,
		example: capability.example,
		docsUrl: pkg.docsUrl,
		revision: catalog.release.revision
	};
}

function isPinnedSdkSource(value, revision) {
	if (typeof value !== 'string' || !URL.canParse(value)) return false;
	const url = new URL(value);
	return (
		url.origin === 'https://github.com' &&
		!url.username &&
		!url.password &&
		url.pathname.startsWith(`/happyvertical/sdk/blob/${revision}/`)
	);
}

export function sdkWorkbookReference(catalog, version, integrity) {
	const { binding, example, docsUrl, revision } = sdkCatalogBinding(
		catalog,
		version,
		'spreadsheet.read-xlsx'
	);
	if (
		binding.memberAccess !== 'awaited-factory-result' ||
		!binding.member ||
		!example?.id ||
		!isPinnedSdkSource(example.url, revision) ||
		!isPinnedSdkSource(docsUrl, revision)
	) {
		throw new Error(
			'SDK workbook reference requires a factory member and release-pinned demo evidence'
		);
	}
	return {
		slug: 'sdk-xlsx-workbook',
		release: sdkCatalogPackage,
		version,
		digest: catalog.digest,
		integrity,
		revision,
		binding,
		example,
		docsUrl
	};
}
