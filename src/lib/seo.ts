import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { site } from '@/config/site';
import { type LocaleType, locales, routing } from '@/i18n/routing';

const OG_LOCALES: Record<LocaleType, string> = {
	en: 'en_US',
	nl: 'nl_NL',
};

/** `/privacy` for the default locale, `/nl/privacy` for the others. */
export const localizedPath = (locale: LocaleType, path: string): string => {
	const normalized = path === '/' ? '' : path;
	if (locale === routing.defaultLocale) {
		return normalized || '/';
	}
	return `/${locale}${normalized}`;
};

export const absoluteUrl = (path: string): string => `${site.url}${path}`;

/** hreflang map: every locale plus x-default (the default locale). */
export const languageAlternates = (path: string): Record<string, string> => ({
	...Object.fromEntries(locales.map((l) => [l, localizedPath(l, path)])),
	'x-default': localizedPath(routing.defaultLocale, path),
});

interface IBuildMetadata {
	locale: LocaleType;
	path: string;
	/** Key in the `Metadata` message namespace. */
	titleKey: string;
	/** Key in the `Metadata` message namespace. */
	descriptionKey: string;
	noIndex?: boolean;
}

export const buildMetadata = async ({
	locale,
	path,
	titleKey,
	descriptionKey,
	noIndex = false,
}: IBuildMetadata): Promise<Metadata> => {
	const t = await getTranslations({ locale, namespace: 'Metadata' });
	const title = t(titleKey);
	const description = t(descriptionKey);
	const url = localizedPath(locale, path);
	const image = localizedPath(locale, '/opengraph-image');

	return {
		metadataBase: new URL(site.url),
		title: path === '/' ? { absolute: title } : title,
		description,
		alternates: {
			canonical: url,
			languages: languageAlternates(path),
		},
		openGraph: {
			type: 'website',
			siteName: site.name,
			title,
			description,
			url,
			locale: OG_LOCALES[locale],
			images: [
				{
					url: image,
					width: 1200,
					height: 630,
					alt: t('ogAlt'),
				},
			],
			alternateLocale: locales
				.filter((l) => l !== locale)
				.map((l) => OG_LOCALES[l]),
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [image],
			...(site.social.twitter ? { site: site.social.twitter } : {}),
		},
		robots: noIndex
			? { index: false, follow: false }
			: { index: true, follow: true },
	};
};

/** Site-wide defaults for the [locale] layout (title template, app name). */
export const buildRootMetadata = async (
	locale: LocaleType,
): Promise<Metadata> => {
	const t = await getTranslations({ locale, namespace: 'Metadata' });

	return {
		metadataBase: new URL(site.url),
		applicationName: site.name,
		title: { default: site.name, template: `%s | ${site.name}` },
		description: t('siteDescription'),
		authors: [{ name: site.author.name, url: site.author.url }],
		creator: site.author.name,
		openGraph: { siteName: site.name, type: 'website' },
	};
};
