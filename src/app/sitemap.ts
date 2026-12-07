import type { MetadataRoute } from 'next';
import { routes } from '@/config/routes';
import { locales } from '@/i18n/routing';
import { absoluteUrl, localizedPath } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
	return routes.flatMap((route) =>
		locales.map((locale) => ({
			url: absoluteUrl(localizedPath(locale, route.path)),
			lastModified: new Date(),
			changeFrequency: route.changeFrequency,
			priority: route.priority,
			alternates: {
				languages: Object.fromEntries(
					locales.map((l) => [l, absoluteUrl(localizedPath(l, route.path))]),
				),
			},
		})),
	);
}
