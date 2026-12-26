import { redirect } from '@sveltejs/kit';
import { featureSections } from '$lib/data/features';
import { featureDomainTarget, legacySectionTargets } from '$lib/legacy-features';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const entries = () => [
	...featureSections.map((section) => ({ section: section.id })),
	...Object.keys(legacySectionTargets).map((section) => ({ section }))
];

export const load: PageServerLoad = ({ params }) => {
	redirect(301, featureDomainTarget(params.section));
};
