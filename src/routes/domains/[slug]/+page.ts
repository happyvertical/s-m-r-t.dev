import { error, redirect } from '@sveltejs/kit';
import { domainRedirectAliases, domains, getDomain } from '$lib/data/domains';
import type { PageLoad } from './$types';

export const prerender = true;

export const entries = () => [
	...domains.map((domain) => ({ slug: domain.slug })),
	...Object.keys(domainRedirectAliases).map((slug) => ({ slug }))
];

export const load: PageLoad = ({ params }) => {
	const aliasTarget = domainRedirectAliases[params.slug];
	if (aliasTarget) redirect(301, aliasTarget);

	const domain = getDomain(params.slug);
	if (!domain) error(404, 'Domain not found');

	return { domain };
};
