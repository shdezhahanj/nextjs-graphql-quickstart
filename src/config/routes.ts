import type { MetadataRoute } from 'next';

export interface IRoute {
	/** Locale-free path, e.g. `/privacy`. */
	path: string;
	/** Key in the `Metadata` message namespace. */
	titleKey: string;
	/** Key in the `Metadata` message namespace. */
	descriptionKey: string;
	priority: number;
	changeFrequency: NonNullable<
		MetadataRoute.Sitemap[number]['changeFrequency']
	>;
}

/**
 * Route registry. Every public page must be listed here: it feeds
 * sitemap.xml and llms.txt. Add the matching `Metadata` messages in
 * messages/{en,nl}.json.
 */
export const routes: IRoute[] = [
	{
		path: '/',
		titleKey: 'homeTitle',
		descriptionKey: 'homeDescription',
		priority: 1,
		changeFrequency: 'weekly',
	},
	{
		path: '/privacy',
		titleKey: 'privacyTitle',
		descriptionKey: 'privacyDescription',
		priority: 0.3,
		changeFrequency: 'yearly',
	},
];
