import { describe, expect, it } from 'vitest';
import { parseEnv } from './env';

describe('parseEnv', () => {
	it('falls back to localhost when NEXT_PUBLIC_SITE_URL is missing', () => {
		expect(parseEnv({}).siteUrl).toBe('http://localhost:3000');
	});

	it('falls back to localhost when it is an empty string', () => {
		expect(parseEnv({ NEXT_PUBLIC_SITE_URL: '' }).siteUrl).toBe(
			'http://localhost:3000',
		);
	});

	it('accepts a valid URL', () => {
		expect(
			parseEnv({ NEXT_PUBLIC_SITE_URL: 'https://example.com' }).siteUrl,
		).toBe('https://example.com');
	});

	it('strips trailing slashes so paths can be appended safely', () => {
		expect(
			parseEnv({ NEXT_PUBLIC_SITE_URL: 'https://example.com//' }).siteUrl,
		).toBe('https://example.com');
	});

	it('throws a readable error for an invalid URL', () => {
		expect(() => parseEnv({ NEXT_PUBLIC_SITE_URL: 'not a url' })).toThrow(
			/NEXT_PUBLIC_SITE_URL/,
		);
	});

	it('rejects non-http protocols', () => {
		expect(() =>
			parseEnv({ NEXT_PUBLIC_SITE_URL: 'ftp://example.com' }),
		).toThrow(/NEXT_PUBLIC_SITE_URL/);
	});
});
