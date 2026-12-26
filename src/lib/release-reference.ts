import type { Guide } from '$lib/data/guides';
import feed from './data/release-reference.generated.json';
import sdk from './data/sdk-reference.generated.json';
import smrtWorkbook from './data/smrt-workbook-reference.generated.json';

type ReleaseBinding = (typeof feed.bindings)[number];

function bindingToSection(binding: ReleaseBinding) {
	return {
		title: binding.label,
		intro: binding.description,
		points: [
			`${binding.name}@${binding.version} · import ${binding.importPath}`,
			...binding.signatures,
			`Shipped declaration: ${binding.sourcePath}`,
			`Archive integrity: ${binding.integrity}`
		],
		code: binding.example,
		filename: 'example.ts',
		links: [{ label: 'Released package archive', href: binding.artifact }]
	};
}

export const releaseReferencePath = `/docs/reference/${feed.slug}`;
export const releaseReferenceRetiredSlugs: readonly string[] = feed.retiredSlugs;
export const releaseReferenceBindings = feed.bindings;

export const smrtWorkbookReferencePath = `/docs/reference/${smrtWorkbook.slug}`;
export const smrtWorkbookReferenceBindings = smrtWorkbook.bindings;

export const releaseReferencePackageLinks = [
	...feed.bindings.map((binding) => ({ ...binding, referencePath: releaseReferencePath })),
	...smrtWorkbook.bindings.map((binding) => ({
		...binding,
		referencePath: smrtWorkbookReferencePath
	}))
];

// Adapt generated release facts to the guide renderer. Editorial guidance lives in tooling.ts.
export const releaseReferenceGuide: Guide = {
	slug: feed.slug,
	title: feed.title,
	eyebrow: 'Release reference',
	lede: feed.intent,
	plainEnglish:
		'This reference covers selected public bindings for this task. Each entry identifies the exact release used to generate it.',
	packages: [...new Set(releaseReferenceBindings.map(({ name }) => name))]
		.filter((name) => name.startsWith('@happyvertical/smrt-'))
		.map((name) => name.replace('@happyvertical/', '')),
	sections: feed.bindings.map(bindingToSection),
	related: [
		{ label: 'Discover developer APIs by intent', href: '/docs/tooling/developer-discovery' }
	]
};

export const sdkReferencePath = `/docs/reference/${sdk.slug}`;

export const smrtWorkbookReleaseReferenceGuide: Guide = {
	slug: smrtWorkbook.slug,
	title: smrtWorkbook.title,
	eyebrow: 'Release reference',
	lede: smrtWorkbook.intent,
	plainEnglish:
		'This reference covers the released smrt workbook import binding and its release catalog entry.',
	packages: [
		...new Set([
			smrtWorkbook.catalog.name,
			...smrtWorkbookReferenceBindings.map(({ name }) => name)
		])
	]
		.filter((name) => name.startsWith('@happyvertical/smrt-'))
		.map((name) => name.replace('@happyvertical/', '')),
	sections: [
		...smrtWorkbook.bindings.map(bindingToSection),
		{
			title: 'Release catalog provenance',
			intro: 'Catalog identity and archive checksum verified from the released framework CLI.',
			points: [
				`${smrtWorkbook.catalog.name}@${smrtWorkbook.catalog.version} · ${smrtWorkbook.catalog.sourcePath}`,
				`Catalog digest: ${smrtWorkbook.catalog.digest}`,
				`Catalog archive integrity: ${smrtWorkbook.catalog.integrity}`
			],
			links: [
				{ label: 'Released CLI archive', href: smrtWorkbook.catalog.artifact, external: true },
				{ label: 'Read XLSX with the SDK', href: sdkReferencePath }
			]
		}
	],
	related: [
		{ label: 'Discover developer APIs by intent', href: '/docs/tooling/developer-discovery' },
		{ label: 'Read XLSX with the SDK', href: sdkReferencePath }
	]
};

export const sdkReleaseReferenceGuide: Guide = {
	slug: sdk.slug,
	title: 'Read XLSX with the SDK',
	eyebrow: 'SDK release catalog',
	lede: 'Find the released SDK adapter and public import for opening an XLSX workbook.',
	plainEnglish:
		'The catalog describes the published SDK capability. Check your project lockfile for the version you can import.',
	packages: [],
	sections: [
		{
			title: sdk.binding.symbol,
			intro: `Call ${sdk.binding.member} on the adapter returned by the awaited factory.`,
			points: [
				`${sdk.binding.packageName}@${sdk.version} · import ${sdk.binding.importPath}`,
				`Catalog: ${sdk.release}@${sdk.version}`,
				`Release revision: ${sdk.revision}`,
				`Catalog digest: ${sdk.digest}`,
				`Example: ${sdk.example.id}`
			],
			links: [
				{ label: 'Released SDK package guidance', href: sdk.docsUrl, external: true },
				{ label: 'Maintained workbook round-trip test', href: sdk.example.url, external: true }
			]
		}
	],
	related: [
		{ label: 'Discover developer APIs by intent', href: '/docs/tooling/developer-discovery' }
	]
};
