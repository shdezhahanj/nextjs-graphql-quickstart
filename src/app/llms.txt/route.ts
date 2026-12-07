import { routes } from '@/config/routes';
import { site } from '@/config/site';
import { routing } from '@/i18n/routing';
import { localizedPath } from '@/lib/seo';
import en from '../../../messages/en.json';

/**
 * llms.txt: a markdown summary for LLMs (https://llmstxt.org).
 * Built from the site config and the route registry.
 */
export const buildLlmsTxt = (): string => {
	const metadata = en.Metadata as Record<string, string>;
	const pages = routes.map((route) => {
		const url = `${site.url}${localizedPath(routing.defaultLocale, route.path)}`;
		return `- [${metadata[route.titleKey]}](${url}): ${metadata[route.descriptionKey]}`;
	});

	return [
		`# ${site.name}`,
		'',
		`> ${metadata.siteDescription}`,
		'',
		'## Pages',
		'',
		...pages,
		'',
		'## Optional',
		'',
		`- [Sitemap](${site.url}/sitemap.xml): all pages in every language`,
		`- [Source code](${site.social.repository}): the repository this site is built from`,
		'',
	].join('\n');
};

export const dynamic = 'force-static';

export function GET(): Response {
	return new Response(buildLlmsTxt(), {
		headers: { 'content-type': 'text/plain; charset=utf-8' },
	});
}
