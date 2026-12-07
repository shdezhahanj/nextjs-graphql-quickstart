import { describe, expect, it } from 'vitest';
import { routes } from '@/config/routes';
import { site } from '@/config/site';
import { buildLlmsTxt, GET } from './route';

describe('llms.txt', () => {
	const body = buildLlmsTxt();

	it('starts with the site name as an H1 and a blockquote summary', () => {
		const lines = body.split('\n');
		expect(lines[0]).toBe(`# ${site.name}`);
		expect(body).toMatch(/^> .+/m);
	});

	it('links every registered route with an absolute URL', () => {
		for (const route of routes) {
			const url =
				route.path === '/' ? `${site.url}/` : `${site.url}${route.path}`;
			expect(body).toContain(`](${url})`);
		}
	});

	it('links the sitemap', () => {
		expect(body).toContain(`${site.url}/sitemap.xml`);
	});

	it('serves plain text markdown', async () => {
		const res = GET();
		expect(res.headers.get('content-type')).toContain('text/plain');
		expect(await res.text()).toBe(body);
	});
});
