import { describe, expect, it } from 'vitest';
import { locales, routing } from './routing';

describe('routing', () => {
	it('supports en (default) and nl', () => {
		expect(locales).toEqual(['en', 'nl']);
		expect(routing.defaultLocale).toBe('en');
	});

	it('only prefixes non-default locales', () => {
		expect(routing.localePrefix).toBe('as-needed');
	});

	it('does not set a NEXT_LOCALE cookie (privacy: no cookies)', () => {
		expect(routing.localeCookie).toBe(false);
	});
});
