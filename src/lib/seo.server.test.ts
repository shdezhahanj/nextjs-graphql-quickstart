import { describe, expect, it, vi } from 'vitest';
import { site } from '@/config/site';
import { absoluteUrl, buildMetadata, localizedPath } from './seo';

vi.mock('next-intl/server', () => ({
	getTranslations: vi.fn(
		async ({ locale, namespace }: { locale: string; namespace: string }) =>
			(key: string) =>
				`${namespace}.${key}[${locale}]`,
	),
}));

describe('localizedPath', () => {
	it('omits the prefix for the default locale', () => {
		expect(localizedPath('en', '/')).toBe('/');
		expect(localizedPath('en', '/privacy')).toBe('/privacy');
	});

	it('prefixes other locales', () => {
		expect(localizedPath('nl', '/')).toBe('/nl');
		expect(localizedPath('nl', '/privacy')).toBe('/nl/privacy');
	});
});

describe('absoluteUrl', () => {
	it('prefixes the site url', () => {
		expect(absoluteUrl('/nl')).toBe(`${site.url}/nl`);
	});
});

describe('buildMetadata', () => {
	const build = (locale: 'en' | 'nl', path = '/privacy') =>
		buildMetadata({
			locale,
			path,
			titleKey: 'privacyTitle',
			descriptionKey: 'privacyDescription',
		});

	it('sets metadataBase from the site url', async () => {
		const md = await build('en');
		expect(md.metadataBase?.toString()).toBe(`${site.url}/`);
	});

	it('uses translated title and description for the locale', async () => {
		const md = await build('nl');
		expect(md.title).toBe('Metadata.privacyTitle[nl]');
		expect(md.description).toBe('Metadata.privacyDescription[nl]');
	});

	it('uses an absolute title on the home page so no template is applied', async () => {
		const md = await build('en', '/');
		expect(md.title).toEqual({ absolute: 'Metadata.privacyTitle[en]' });
	});

	it('sets a canonical for the current locale', async () => {
		expect((await build('en')).alternates?.canonical).toBe('/privacy');
		expect((await build('nl')).alternates?.canonical).toBe('/nl/privacy');
	});

	it('lists every locale plus x-default as hreflang alternates', async () => {
		const languages = (await build('nl')).alternates?.languages;
		expect(languages).toEqual({
			en: '/privacy',
			nl: '/nl/privacy',
			'x-default': '/privacy',
		});
	});

	it('fills openGraph with locale, siteName and url', async () => {
		const og = (await build('nl')).openGraph;
		expect(og).toMatchObject({
			type: 'website',
			siteName: site.name,
			locale: 'nl_NL',
			url: '/nl/privacy',
			alternateLocale: ['en_US'],
		});
	});

	it('points openGraph and twitter at the generated locale-specific image', async () => {
		const md = await build('nl');
		expect(md.openGraph?.images).toEqual([
			expect.objectContaining({
				url: '/nl/opengraph-image',
				width: 1200,
				height: 630,
				alt: 'Metadata.ogAlt[nl]',
			}),
		]);
		expect(md.twitter?.images).toEqual(['/nl/opengraph-image']);
		const en = await build('en');
		expect(en.openGraph?.images).toEqual([
			expect.objectContaining({ url: '/opengraph-image' }),
		]);
	});

	it('adds a twitter card', async () => {
		expect((await build('en')).twitter).toMatchObject({
			card: 'summary_large_image',
		});
	});

	it('is indexable by default and noindex when requested', async () => {
		expect((await build('en')).robots).toMatchObject({
			index: true,
			follow: true,
		});
		const noindex = await buildMetadata({
			locale: 'en',
			path: '/x',
			titleKey: 'a',
			descriptionKey: 'b',
			noIndex: true,
		});
		expect(noindex.robots).toMatchObject({ index: false, follow: false });
	});
});
