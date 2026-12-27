import { error } from '@sveltejs/kit';
import { getWhyTopic, whyTopics } from '$lib/data/why-topics';

export const prerender = true;

export function entries() {
	return whyTopics.map((topic) => ({ slug: topic.slug }));
}

export function load({ params }: { params: { slug: string } }) {
	const topic = getWhyTopic(params.slug);
	if (!topic) throw error(404, `Unknown topic: ${params.slug}`);
	return { topic };
}
