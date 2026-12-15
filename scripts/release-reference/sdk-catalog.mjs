import { createHash } from 'node:crypto';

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

export function sdkCatalogBinding(catalog, version, id) {
	if (catalog?.schemaVersion !== 1) throw new Error('Unsupported SDK reference catalog schema');
	const { digest, ...payload } = catalog;
	const expected =
		'sha256:' +
		createHash('sha256')
			.update(JSON.stringify(canonical(payload)))
			.digest('hex');
	if (digest !== expected) throw new Error('SDK reference catalog digest mismatch');
	if (
		catalog.release?.packageName !== '@happyvertical/sdk-mcp' ||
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
