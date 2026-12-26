import type { PackageStatus } from '$lib/data/packages';

export type CanonicalReadiness =
	'Stable' | 'Preview' | 'Experimental' | 'Deprecated' | 'Internal' | 'Roadmap / External';

/**
 * Shared release readiness label mapped from a package's canonical `PackageStatus`.
 * Used across `/domains/*`, `/docs/reference/packages`, and `/docs/reference/packages/*`
 * so package readiness cannot disagree between entry points.
 */
export function getPackageReadiness(status: PackageStatus | undefined): CanonicalReadiness {
	switch (status) {
		case 'experimental':
		case 'stub':
			return 'Experimental';
		case 'deprecated':
			return 'Deprecated';
		case 'preview':
		case 'new':
			return 'Preview';
		case 'private':
			return 'Internal';
		case 'foundation':
		case 'stable':
		default:
			return 'Stable';
	}
}
