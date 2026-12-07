import { describe, expect, it } from 'vitest';
import { Icons } from '@/components/atoms/Icon/Icons';
import { locales } from '@/i18n/routing';
import {
	CAPABILITIES,
	FEATURES,
	LANGUAGES,
	STAGGER_CLASSES,
} from './constants';
import { BREAKPOINTS } from './enum';

describe('LANGUAGES', () => {
	it('stays in sync with the routing locales', () => {
		expect(LANGUAGES.map((l) => l.value)).toEqual([...locales]);
	});
});

describe('FEATURES', () => {
	it('has unique ids', () => {
		const ids = FEATURES.map((f) => f.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('only references icons that exist', () => {
		for (const feature of FEATURES) {
			expect(Object.keys(Icons)).toContain(feature.icon);
		}
	});
});

describe('CAPABILITIES', () => {
	it('has unique ids and translation keys', () => {
		const ids = CAPABILITIES.map((c) => c.id);
		const keys = CAPABILITIES.map((c) => c.key);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(keys).size).toBe(keys.length);
	});

	it('only references icons that exist', () => {
		for (const capability of CAPABILITIES) {
			expect(Object.keys(Icons)).toContain(capability.icon);
		}
	});

	it('covers the template features that are shown on the home page', () => {
		expect(CAPABILITIES.map((c) => c.key)).toEqual([
			'testFirst',
			'seoAi',
			'privacy',
			'security',
			'languages',
			'aiAssistant',
		]);
	});
});

describe('STAGGER_CLASSES', () => {
	it('has a delay class for every feature (no inline styles: CSP forbids them)', () => {
		expect(STAGGER_CLASSES.length).toBeGreaterThanOrEqual(FEATURES.length);
		for (const cls of STAGGER_CLASSES) {
			expect(cls).toMatch(/animation-delay/);
		}
	});
});

describe('BREAKPOINTS', () => {
	it('are pixel values in ascending order', () => {
		const values = Object.values(BREAKPOINTS).map((v) =>
			Number.parseInt(v, 10),
		);
		expect(values).toEqual([...values].sort((a, b) => a - b));
	});
});
