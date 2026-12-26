import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const stableVersion = /^\d+\.\d+\.\d+$/;
const compareVersions = (left, right) => left.localeCompare(right, 'en', { numeric: true });

export function pinStatus(name, locked, packument, now = Date.now()) {
	const released = packument['dist-tags']?.latest;
	const published = Date.parse(packument.time?.[released]);
	if (!stableVersion.test(released) || !Number.isFinite(published))
		throw new Error(`No dated latest release for ${name}`);
	if (!stableVersion.test(locked)) throw new Error(`Unsupported locked release for ${name}`);

	const comparison = compareVersions(released, locked);
	const ahead = comparison > 0;
	// Frequent releases must not reset the age of an already outstanding update.
	const updateDates = Object.entries(packument.time)
		.filter(
			([version]) =>
				stableVersion.test(version) &&
				compareVersions(version, locked) > 0 &&
				compareVersions(version, released) <= 0
		)
		.map(([, date]) => Date.parse(date))
		.filter(Number.isFinite);
	const ageHours = ahead
		? Math.max(0, Math.floor((now - Math.min(...updateDates)) / 3_600_000))
		: 0;
	const action = ahead
		? ageHours >= 72
			? 'Investigate compatibility and check the Renovate pin-update PR.'
			: 'Allow the existing Renovate update window.'
		: comparison === 0
			? 'Current.'
			: 'Verify the registry release tag.';
	return `| ${name} | ${released} | ${locked} | ${ageHours}h | Site maintainers | ${action} |`;
}

async function main() {
	const root = new URL('../', import.meta.url);
	const npmrc = await readFile(new URL('.npmrc', root), 'utf8');
	const registry = npmrc.match(/^@happyvertical:registry=(\S+)/m)?.[1];
	if (!registry) throw new Error('No configured HappyVertical registry');
	const feed = JSON.parse(
		await readFile(new URL('src/lib/data/release-reference.generated.json', root), 'utf8')
	);
	const sdk = JSON.parse(
		await readFile(new URL('src/lib/data/sdk-reference.generated.json', root), 'utf8')
	);
	const smrtWorkbook = JSON.parse(
		await readFile(new URL('src/lib/data/smrt-workbook-reference.generated.json', root), 'utf8')
	);
	const packages = new Map(feed.bindings.map(({ name, version }) => [name, version]));
	for (const { name, version } of smrtWorkbook.bindings) packages.set(name, version);
	if (smrtWorkbook.catalog?.name && smrtWorkbook.catalog?.version) {
		packages.set(smrtWorkbook.catalog.name, smrtWorkbook.catalog.version);
	}
	packages.set(sdk.release, sdk.version);
	console.log('### Release reference pin age (advisory)');
	console.log('| Package | Released | Locked | Update age | Owner | Next action |');
	console.log('| --- | --- | --- | --- | --- | --- |');
	for (const [name, locked] of packages) {
		try {
			const response = await fetch(new URL(name.replace('/', '%2f'), registry), {
				signal: AbortSignal.timeout(15_000)
			});
			if (!response.ok) throw new Error(`registry HTTP ${response.status}`);
			console.log(pinStatus(name, locked, await response.json()));
		} catch (error) {
			console.log(
				`| ${name} | Unknown | ${locked} | Unknown | Site maintainers | Registry check failed (${error.message}). Retry the advisory check. |`
			);
		}
	}
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
	await main();
}
