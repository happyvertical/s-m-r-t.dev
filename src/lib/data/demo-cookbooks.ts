/**
 * Derived demo catalog (#462): enriches `@happyvertical/smrt-planner/core`'s
 * curated `libraryCookbooks` with category grouping, SVG icon paths, workspace
 * section labels, and recipe titles so `/demo` never drifts from the installed
 * planner package.
 */

import {
	getLibraryCookbook,
	libraryCookbooks,
	recipesById,
	type LibraryCookbook
} from '@happyvertical/smrt-planner/core';
import { cookbookHref } from '$lib/build-handoff';

export type CookbookCategoryId = 'all' | 'retail-food' | 'trades-field' | 'studios-services';

export interface CookbookCategory {
	id: CookbookCategoryId;
	label: string;
	badge?: string;
}

export interface DemoCookbookCard {
	id: string;
	cookbookName: string;
	icon: string;
	iconPaths: readonly string[];
	group: Exclude<CookbookCategoryId, 'all'>;
	cookbookBadge: string;
	cookbookSummary: string;
	workspaces: string[];
	recipeLabels: string[];
	keywords: string[];
	href: string;
}

export const cookbookCategories: readonly CookbookCategory[] = [
	{ id: 'all', label: 'All cookbooks' },
	{ id: 'retail-food', label: 'Retail, food & hospitality', badge: 'Retail & food' },
	{ id: 'studios-services', label: 'Studios, agencies & community', badge: 'Studio & community' },
	{
		id: 'trades-field',
		label: 'Trades, rentals & field service',
		badge: 'Trades & field service'
	}
];

const categoryBadgeById = new Map<CookbookCategoryId, string>(
	cookbookCategories.flatMap((entry) => (entry.badge ? [[entry.id, entry.badge]] : []))
);

function groupForCookbook(id: string): Exclude<CookbookCategoryId, 'all'> {
	switch (id) {
		case 'bakery':
		case 'roaster':
		case 'salon':
			return 'retail-food';
		case 'electrician':
		case 'equipment-rental':
		case 'landscaping':
		case 'mechanic':
		case 'painter':
		case 'plumber':
		case 'roofer':
		case 'welder':
			return 'trades-field';
		default:
			return 'studios-services';
	}
}

const ICON_PATHS = new Map<string, readonly string[]>([
	[
		'bread',
		[
			'M7 3h10a4 4 0 0 1 2.4 7.2L20 19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2l.6-8.8A4 4 0 0 1 7 3z',
			'M9 13l1 3',
			'M14 13l1 3'
		]
	],
	[
		'car',
		[
			'M5 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
			'M15 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
			'M5 17h-2v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6-6h15m-6 0v-5'
		]
	],
	[
		'flame',
		[
			'M12 12c2-2.96 0-7-1-8 0 3.038-1.773 4.741-3 6-1.226 1.26-2 3.24-2 5a6 6 0 1 0 12 0c0-1.532-1.056-3.94-2-5-1.786 3-2.791 3-4 2z'
		]
	],
	[
		'yoga',
		[
			'M11 4a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
			'M4 20h4l1.5-3',
			'M17 20l-1-5h-5l1-7',
			'M4 10l4-1l4-1l4 1.5l4 1.5'
		]
	],
	[
		'leaf',
		[
			'M5 21c.5-4.5 2.5-8 7-10',
			'M9 18c6.218 0 10.5-3.288 11-12v-2h-4.014c-9 0-11.986 4-12 9c0 1 0 3 2 5h3z'
		]
	],
	[
		'scissors',
		[
			'M6 7m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
			'M6 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
			'M8.6 8.6l10.4 10.4',
			'M8.6 15.4l10.4-10.4'
		]
	],
	[
		'coffee',
		[
			'M3 14c0.83 0.64 2.08 1.02 3.5 1c1.42 0.02 2.67 -0.36 3.5 -1c0.83 -0.64 2.08 -1.02 3.5 -1c1.42 -0.02 2.67 0.36 3.5 1',
			'M8 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2',
			'M12 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2',
			'M3 10h14v5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-5z',
			'M16.75 16.73a3 3 0 1 0 0.25 -5.56'
		]
	],
	[
		'forklift',
		[
			'M5 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
			'M13 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
			'M7 17h4',
			'M3 17v-6h13v6',
			'M5 11v-4h4',
			'M9 11v-6h4l3 6',
			'M22 15h-3v-10',
			'M16 13h3'
		]
	],
	['heart', ['M19.5 12.572l-7.5 7.428l-7.5-7.428a5 5 0 1 1 7.5-6.566a5 5 0 1 1 7.5 6.572']],
	['pencil', ['M4 20h4l10.5-10.5a2.828 2.828 0 1 0-4-4l-10.5 10.5v4', 'M13.5 6.5l4 4']],
	['tool', ['M7 10h3v-3l-3.5-3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8l3.5 3.5']],
	['bolt', ['M13 3v7h6l-8 11v-7H5l8-11']],
	[
		'brush',
		[
			'M3 21v-4a4 4 0 1 1 4 4h-4',
			'M21 3a16 16 0 0 0-12.8 10.2',
			'M21 3a16 16 0 0 1-10.2 12.8',
			'M10.6 9a9 9 0 0 1 4.4 4.4'
		]
	],
	[
		'home',
		[
			'M5 12H3l9-9l9 9h-2',
			'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7',
			'M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6'
		]
	],
	[
		'music',
		[
			'M3 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0',
			'M13 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0',
			'M9 17v-13h10v13',
			'M9 8h10'
		]
	],
	[
		'microphone',
		[
			'M15 12.9a5 5 0 1 0-3.902-3.9',
			'M15 12.9l-3.902-3.899l-7.513 8.584a2 2 0 1 0 2.827 2.83l8.588-7.515z'
		]
	]
]);

const DEFAULT_ICON_PATHS: readonly string[] = ['M4 5h16v14H4z', 'M8 9h8', 'M8 13h5'];

function extractWorkspaces(cookbook: LibraryCookbook): string[] {
	const layout = cookbook.document.layout;
	const hidden = new Set(layout?.hidden ?? []);
	const customById = new Map(
		(layout?.customSections ?? []).map((section) => [section.id, section.label])
	);
	const labels: string[] = [];
	const seen = new Set<string>();

	for (const id of layout?.sectionOrder ?? []) {
		if (hidden.has(id)) continue;
		const customLabel = customById.get(id);
		const label =
			customLabel ??
			(id.startsWith('section:')
				? id
						.slice('section:'.length)
						.replace(/[-_]+/g, ' ')
						.replace(/^\w/, (c) => c.toUpperCase())
				: null);
		if (label && !seen.has(label)) {
			seen.add(label);
			labels.push(label);
		}
	}

	if (labels.length === 0) {
		for (const section of layout?.customSections ?? []) {
			if (!hidden.has(section.id) && !seen.has(section.label)) {
				seen.add(section.label);
				labels.push(section.label);
			}
		}
	}

	return labels;
}

const featuredOrder = [
	'agency',
	'bakery',
	'yoga-studio',
	'roaster',
	'mechanic',
	'nonprofit',
	'salon',
	'equipment-rental'
];

function toDemoCard(cookbook: LibraryCookbook): DemoCookbookCard {
	const group = groupForCookbook(cookbook.id);
	const recipeLabels = cookbook.document.recipes.map((id) => recipesById.get(id)?.label ?? id);
	return {
		id: cookbook.id,
		cookbookName: cookbook.name,
		icon: cookbook.icon,
		iconPaths: ICON_PATHS.get(cookbook.icon) ?? DEFAULT_ICON_PATHS,
		group,
		cookbookBadge: categoryBadgeById.get(group) ?? 'Cookbook',
		cookbookSummary: cookbook.summary,
		workspaces: extractWorkspaces(cookbook),
		recipeLabels,
		keywords: cookbook.keywords,
		href: cookbookHref(cookbook.id)
	};
}

export const demoCookbooks: readonly DemoCookbookCard[] = [...libraryCookbooks]
	.sort((a, b) => {
		const ai = featuredOrder.indexOf(a.id);
		const bi = featuredOrder.indexOf(b.id);
		if (ai !== -1 && bi !== -1) return ai - bi;
		if (ai !== -1) return -1;
		if (bi !== -1) return 1;
		return a.name.localeCompare(b.name, 'en');
	})
	.map(toDemoCard);

export function findDemoCookbookName(id: string | null): string | null {
	if (!id) return null;
	return getLibraryCookbook(id)?.name ?? null;
}

export function filterDemoCookbooks(
	query: string,
	category: CookbookCategoryId
): DemoCookbookCard[] {
	const needle = query.trim().toLowerCase();
	return demoCookbooks.filter((cookbook) => {
		if (category !== 'all' && cookbook.group !== category) return false;
		if (!needle) return true;
		const haystack = [
			cookbook.cookbookName,
			cookbook.cookbookSummary,
			cookbook.cookbookBadge,
			...cookbook.workspaces,
			...cookbook.recipeLabels,
			...cookbook.keywords
		]
			.join(' ')
			.toLowerCase();
		return haystack.includes(needle);
	});
}
