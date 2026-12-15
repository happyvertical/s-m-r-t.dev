import { error, redirect } from '@sveltejs/kit';
import { getReferenceGuide, referenceGuides } from '$lib/data/reference';
import { releaseReferencePath, releaseReferenceRetiredSlugs } from '$lib/release-reference';
import type { PageLoad } from './$types';

export const prerender = true;
export const entries = () =>
	[...referenceGuides.map((guide) => guide.slug), ...releaseReferenceRetiredSlugs].map((slug) => ({
		slug
	}));

export const load: PageLoad = ({ params }) => {
	const guide = getReferenceGuide(params.slug);
	if (releaseReferenceRetiredSlugs.includes(params.slug)) redirect(301, releaseReferencePath);
	if (!guide) error(404, 'Reference page not found');
	return { guide };
};
