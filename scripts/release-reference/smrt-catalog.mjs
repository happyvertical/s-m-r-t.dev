import { createHash } from 'node:crypto';

export const smrtCatalogPackage = '@happyvertical/smrt-cli';
export const smrtCatalogPath = 'dist/knowledge/catalog.json';
export const smrtSpreadsheetsPackage = '@happyvertical/smrt-spreadsheets';

export function smrtWorkbookCatalog(contents, version) {
	const catalog = JSON.parse(contents);
	if (catalog?.schemaVersion !== 1) throw new Error('Unsupported smrt reference catalog schema');
	if (catalog.cliVersion !== version)
		throw new Error('smrt reference catalog release differs from the pin');
	if (!Array.isArray(catalog.entries) || !Array.isArray(catalog.diagnostics)) {
		throw new Error('Missing smrt reference catalog entries or diagnostics');
	}
	if (catalog.diagnostics.length) throw new Error('smrt reference catalog contains diagnostics');
	const spreadsheets = catalog.entries.filter(
		(entry) =>
			entry?.layer === 'smrt' &&
			entry.origin === 'release-catalog' &&
			entry.category === 'package' &&
			entry.id === smrtSpreadsheetsPackage &&
			entry.packageName === smrtSpreadsheetsPackage
	);
	if (spreadsheets.length !== 1 || spreadsheets[0].version !== version) {
		throw new Error(
			`smrt reference catalog does not identify one ${smrtSpreadsheetsPackage}@${version}`
		);
	}
	return {
		name: smrtCatalogPackage,
		version,
		sourcePath: smrtCatalogPath,
		digest: `sha256:${createHash('sha256').update(contents).digest('hex')}`
	};
}
