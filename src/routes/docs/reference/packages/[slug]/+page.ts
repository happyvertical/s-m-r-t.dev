import { error } from '@sveltejs/kit';
import { toAnchorId } from '$lib/data/anchors';
import { getPackage, packages } from '$lib/data/packages';
import { releaseReferencePackageLinks } from '$lib/release-reference';
import type { PageLoad } from './$types';

export const prerender = true;

export const entries = () => packages.map((pkg) => ({ slug: pkg.slug }));

export const load: PageLoad = ({ params }) => {
	const pkg = getPackage(params.slug);
	if (!pkg) error(404, 'Package not found');
	const references = releaseReferencePackageLinks.filter(
		({ name }) => name === `@happyvertical/${pkg.slug}`
	);
	if (!references.length) return { pkg };
	return {
		pkg: {
			...pkg,
			details: [
				...pkg.details,
				...references.map(({ label, signatures, referencePath }) => ({
					title: label,
					body: signatures.join(' · '),
					href: `${referencePath}#${toAnchorId(label)}`,
					linkLabel: 'Read the released API reference'
				}))
			]
		}
	};
};
