import { describe, expect, it } from 'vitest';
import { routes } from './routes';

describe('route registry', () => {
	it('includes the home and privacy pages', () => {
		const paths = routes.map((r) => r.path);
		expect(paths).toContain('/');
		expect(paths).toContain('/privacy');
	});

	it('has unique, absolute, locale-free paths', () => {
		const paths = routes.map((r) => r.path);
		expect(new Set(paths).size).toBe(paths.length);
		for (const path of paths) {
			expect(path.startsWith('/')).toBe(true);
			expect(path).not.toMatch(/^\/(en|nl)(\/|$)/);
		}
	});

	it('gives each route i18n keys for llms.txt and metadata', () => {
		for (const route of routes) {
			expect(route.titleKey).toBeTruthy();
			expect(route.descriptionKey).toBeTruthy();
		}
	});
});
