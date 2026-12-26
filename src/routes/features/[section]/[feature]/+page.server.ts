import { redirect } from '@sveltejs/kit';
import { features } from '$lib/data/features';
import { featureDomainTarget, legacyFeatureTargets } from '$lib/legacy-features';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const entries = () => [
	...features.map((item) => ({ section: item.section, feature: item.id })),
	...Object.keys(legacyFeatureTargets).map((key) => {
		const [section, feature] = key.split('/');
		return { section, feature };
	})
];

export const load: PageServerLoad = ({ params }) => {
	redirect(301, featureDomainTarget(params.section, params.feature));
};
