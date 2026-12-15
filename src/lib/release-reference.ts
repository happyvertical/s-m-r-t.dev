import type { Guide } from '$lib/data/guides';
import feed from './data/release-reference.generated.json';

export const releaseReferencePath = `/docs/reference/${feed.slug}`;
export const releaseReferenceRetiredSlugs: readonly string[] = feed.retiredSlugs;
export const releaseReferenceBindings = feed.bindings;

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
	sections: feed.bindings.map((binding) => ({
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
	})),
	related: [
		{ label: 'Discover developer APIs by intent', href: '/docs/tooling/developer-discovery' }
	]
};
