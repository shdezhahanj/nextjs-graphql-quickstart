import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');
const THEME = path.join(SRC, 'styles', 'theme');

// Places that may hold colour values on purpose:
// - the theme files, where tokens are defined
// - src/config/colors.ts, the static copies for the manifest, theme colour and OG image
//   (checked against the theme by colors.server.test.ts)
// - brand artwork, which keeps its own colours
const COLOUR_EXEMPT = [
	THEME,
	path.join(SRC, 'config', 'colors.ts'),
	path.join(SRC, 'components', 'atoms', 'Icon', 'icons'),
];

const listFiles = (dir: string): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) return listFiles(full);
		const isSource =
			/\.(ts|tsx|css)$/.test(entry.name) &&
			!/\.test\.(ts|tsx)$/.test(entry.name);
		return isSource ? [full] : [];
	});

const tokensOf = (file: string): Map<string, string> =>
	new Map(
		[
			...readFileSync(path.join(THEME, file), 'utf8').matchAll(
				/--color-([a-z0-9-]+):\s*([^;]+);/g,
			),
		].map((match) => [match[1], match[2].trim().toLowerCase()]),
	);

const light = tokensOf('_base.css');
const dark = tokensOf('_dark.css');
const themeValues = new Set([...light.values(), ...dark.values()]);

const sources = listFiles(SRC).map((file) => ({
	file: path.relative(ROOT, file),
	absolute: file,
	code: readFileSync(file, 'utf8'),
}));

const colourSources = sources.filter(
	({ absolute }) =>
		!COLOUR_EXEMPT.some(
			(exempt) =>
				absolute === exempt || absolute.startsWith(`${exempt}${path.sep}`),
		),
);

const hits = (
	pattern: RegExp,
	files: { file: string; code: string }[] = sources,
): string[] =>
	files.flatMap(({ file, code }) =>
		[...code.matchAll(pattern)].map((match) => `${file}: ${match[0]}`),
	);

const PALETTE_CLASS =
	/\b(bg|text|border|ring|fill|stroke|from|to|via|outline|divide|placeholder|shadow|accent|caret|decoration)-(white|black|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)(-\d{2,3})?\b/g;

describe('theme colour classes', () => {
	it('uses no Tailwind palette colours, because the palette is removed from the theme', () => {
		expect(hits(PALETTE_CLASS)).toEqual([]);
	});

	it('clears Tailwind default colours before defining the tokens', () => {
		expect(readFileSync(path.join(THEME, '_base.css'), 'utf8')).toMatch(
			/--color-\*:\s*initial;/,
		);
	});

	it('loads Tailwind before the theme so the palette reset runs after the defaults', () => {
		const globals = readFileSync(
			path.join(SRC, 'styles', 'globals.css'),
			'utf8',
		);
		expect(globals.indexOf('tailwindcss/index.css')).toBeGreaterThanOrEqual(0);
		expect(globals.indexOf('tailwindcss/index.css')).toBeLessThan(
			globals.indexOf('./theme/index.css'),
		);
	});

	it('uses no text-text-* classes, because the theme has no text-text namespace', () => {
		expect(hits(/\btext-text-[a-z-]+\b/g)).toEqual([]);
	});

	it('maps every text-tx-* class to a variable in the theme', () => {
		const unknown = sources.flatMap(({ file, code }) =>
			[...code.matchAll(/\btext-tx-[a-z-]+\b/g)]
				.filter((match) => !light.has(match[0].slice('text-'.length)))
				.map((match) => `${file}: ${match[0]}`),
		);
		expect(unknown).toEqual([]);
	});
});

describe('stacking layers', () => {
	const baseCss = readFileSync(path.join(THEME, '_base.css'), 'utf8');

	it('uses no z-<number>, z-auto or arbitrary z-index classes, only named layers', () => {
		expect(hits(/(?<![\w-])-?z-(\d+|auto|\[[^\]]*\])(?![\w-])/g)).toEqual([]);
	});

	it('defines every named layer a component uses in the base styles', () => {
		const used = new Set(
			sources.flatMap(({ code }) =>
				[
					...code.matchAll(/(?<![\w-])z-(?!index\b)([a-z][a-z-]*)(?![\w-])/g),
				].map((match) => match[1]),
			),
		);
		const undefinedLayers = [...used].filter(
			(name) => !baseCss.includes(`@utility z-${name} {`),
		);
		expect(undefinedLayers).toEqual([]);
	});

	it('defines the content and header layers in the base styles', () => {
		expect(baseCss).toContain('@utility z-content {');
		expect(baseCss).toContain('@utility z-header {');
	});

	it('declares the layer values as theme variables, not on :root', () => {
		const themeBlock = baseCss.match(/@theme\s*\{[\s\S]*?\n\}/)?.[0] ?? '';
		expect(themeBlock).toMatch(/--z-content:\s*10;/);
		expect(themeBlock).toMatch(/--z-header:\s*40;/);
	});

	it('gives every sticky element a named layer so content cannot paint over it', () => {
		const stickyWithoutLayer = sources.flatMap(({ file, code }) =>
			code
				.split('\n')
				.filter(
					(line) =>
						/className=.*\bsticky\b/.test(line) &&
						!/(?<![\w-])z-[a-z]/.test(line),
				)
				.map((line) => `${file}: ${line.trim()}`),
		);
		expect(stickyWithoutLayer).toEqual([]);
	});
});

describe('colour values', () => {
	it('has no hex, rgb, hsl or oklch literals outside the exempt places', () => {
		expect(
			hits(
				/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/g,
				colourSources,
			),
		).toEqual([]);
	});

	it('takes every box-shadow colour from a theme token, not a literal black', () => {
		const shadows = [
			...readFileSync(path.join(THEME, '_base.css'), 'utf8').matchAll(
				/--shadow[a-z0-9-]*:\s*([^;]+);/g,
			),
		].map((match) => match[1]);
		expect(shadows.length).toBeGreaterThan(0);
		expect(
			shadows.filter((value) => !value.includes('var(--color-shadow)')),
		).toEqual([]);
	});

	it('has no named colours in CSS outside the theme', () => {
		const css = colourSources.filter(({ file }) => file.endsWith('.css'));
		expect(
			hits(
				/:\s*(white|black|red|blue|green|gray|grey|silver|navy|teal|purple|yellow|orange|pink)\b/g,
				css,
			),
		).toEqual([]);
	});

	it('defines the same colour tokens in the light and dark themes', () => {
		expect([...dark.keys()].sort()).toEqual([...light.keys()].sort());
	});

	it('draws the logo only in theme colours, black or white', () => {
		const logo = readFileSync(
			path.join(ROOT, 'public/assets/svg/logo.svg'),
			'utf8',
		);
		const colours = [
			...logo.matchAll(/(?:fill|stroke|stop-color)="([^"]+)"/g),
		].map((match) => match[1].toLowerCase());
		const allowed = new Set([
			...themeValues,
			'black',
			'white',
			'none',
			'currentcolor',
		]);
		expect(colours.filter((colour) => !allowed.has(colour))).toEqual([]);
	});
});
