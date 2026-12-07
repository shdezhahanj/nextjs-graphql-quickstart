import { describe, expect, it } from 'vitest';
import { routes } from '@/config/routes';
import { site } from '@/config/site';
import sitemap from './sitemap';

describe('sitemap', () => {
	const entries = sitemap();

	it('has one entry per route and locale', () => {
		expect(entries).toHaveLength(routes.length * 2);
	});

	it('uses absolute URLs without a prefix for the default locale', () => {
		const urls = entries.map((e) => e.url);
		expect(urls).toContain(`${site.url}/`);
		expect(urls).toContain(`${site.url}/nl`);
		expect(urls).toContain(`${site.url}/privacy`);
		expect(urls).toContain(`${site.url}/nl/privacy`);
	});

	it('declares language alternates on every entry', () => {
		for (const entry of entries) {
			expect(Object.keys(entry.alternates?.languages ?? {})).toEqual(
				expect.arrayContaining(['en', 'nl']),
			);
		}
		const privacy = entries.find((e) => e.url === `${site.url}/privacy`);
		expect(privacy?.alternates?.languages).toMatchObject({
			en: `${site.url}/privacy`,
			nl: `${site.url}/nl/privacy`,
		});
	});

	it('gives the home page the top priority', () => {
		const home = entries.find((e) => e.url === `${site.url}/`);
		expect(home?.priority).toBe(1);
	});
});
