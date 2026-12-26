import { redirect } from '@sveltejs/kit';

export const prerender = true;

// The #358 /blocks landing now resolves cleanly to /domains.
export const load = () => redirect(301, '/domains');
