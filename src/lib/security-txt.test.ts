import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const text = readFileSync(resolve(process.cwd(), 'static/.well-known/security.txt'), 'utf8');

describe('security.txt (RFC 9116)', () => {
	it('names a private contact and the policy', () => {
		expect(text).toMatch(
			/^Contact: https:\/\/github\.com\/happyvertical\/smrt\/security\/advisories\/new$/m
		);
		expect(text).toMatch(
			/^Policy: https:\/\/github\.com\/happyvertical\/smrt\/blob\/main\/SECURITY\.md$/m
		);
	});

	it('has an Expires date that has not passed', () => {
		const expires = text.match(/^Expires: (.+)$/m)?.[1];
		expect(expires).toBeTruthy();
		expect(new Date(expires as string).getTime()).toBeGreaterThan(Date.now());
	});
});
