import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STATIC_COLORS } from './colors';

const tokensOf = (file: string): Map<string, string> =>
	new Map(
		[
			...readFileSync(
				path.join(process.cwd(), 'src', 'styles', 'theme', file),
				'utf8',
			).matchAll(/--color-([a-z0-9-]+):\s*([^;]+);/g),
		].map((match) => [match[1], match[2].trim().toLowerCase()]),
	);

const light = tokensOf('_base.css');
const dark = tokensOf('_dark.css');

// The manifest, theme-color meta tag and OG image cannot read CSS variables,
// so they use these copies. They must equal the theme tokens.
describe('STATIC_COLORS matches the theme', () => {
	it('uses the light background token for the page and theme colour', () => {
		expect(STATIC_COLORS.light.background).toBe(light.get('background'));
	});

	it('uses the light primary token for the manifest and OG gradient', () => {
		expect(STATIC_COLORS.light.primary).toBe(light.get('primary'));
	});

	it('uses the light accent token for the OG gradient', () => {
		expect(STATIC_COLORS.light.accent).toBe(light.get('accent'));
	});

	it('uses the light body text token for the OG image text', () => {
		expect(STATIC_COLORS.light.text).toBe(light.get('tx-regular'));
	});

	it('uses the dark background token for the dark theme colour', () => {
		expect(STATIC_COLORS.dark.background).toBe(dark.get('background'));
	});
});
