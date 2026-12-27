/**
 * The site's doors, written once.
 *
 * Two lists share this module so no page repeats a label or a path by hand:
 *  - `doors`: the three places the demo map leads (BUILD, DOMAINS, DOCS), read
 *    by the demo route, its controls and the map's hub.
 *  - `primaryLinks`: the site header, in order: Why?, Build, Docs.
 */

export const WHY_PATH = '/why';
/** Kept as an alias for `/why` so callers share one canonical address. */
export const WHY_SMRT_PATH = WHY_PATH;
export const BUILD_DOOR_PATH = '/build';
/** Alias for `/build`, replacing the earlier `/start` address. */
export const START_PATH = BUILD_DOOR_PATH;
export const PACKAGES_PATH = '/packages';
export const DOMAINS_PATH = '/domains';
export const DOCS_PATH = '/docs';

/** Interactive entry points consolidated under `/build` while keeping their direct URLs. */
export const BUILD_PATH = '/build-a-boilerplate';
export const FEATURES_PATH = '/features';
export const TOOLS_PATH = '/tools';
export const DEMO_PATH = '/demo';

export interface Door {
	id: 'build' | 'domains' | 'docs';
	label: string;
	note: string;
	href: string;
	/** The one door drawn as the call to action. */
	hot: boolean;
}

export const doors: readonly Door[] = [
	{ id: 'build', label: 'Build', note: 'build-a-boilerplate', href: BUILD_PATH, hot: true },
	{ id: 'domains', label: 'Domains', note: 'platform domains', href: DOMAINS_PATH, hot: false },
	{ id: 'docs', label: 'Docs', note: 'for developers and agents', href: DOCS_PATH, hot: false }
];

export interface PrimaryLink {
	label: string;
	href: string;
}

/** The header navigation, in order: Why? · Build · Docs. */
export const primaryLinks: readonly PrimaryLink[] = [
	{ label: 'Why?', href: WHY_PATH },
	{ label: 'Build', href: BUILD_DOOR_PATH },
	{ label: 'Docs', href: DOCS_PATH }
];
