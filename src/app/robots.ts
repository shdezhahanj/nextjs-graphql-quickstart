import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

/** AI search / answer engines that cite and link back to the site. */
export const AI_SEARCH_BOTS = [
	'OAI-SearchBot',
	'Claude-SearchBot',
	'PerplexityBot',
];

/** Crawlers that collect content to train models. */
export const AI_TRAINING_BOTS = [
	'GPTBot',
	'ClaudeBot',
	'Google-Extended',
	'CCBot',
	'Applebot-Extended',
];

const rule = (userAgent: string, allowed: boolean) =>
	allowed
		? { userAgent, allow: '/', disallow: '/api/' }
		: { userAgent, disallow: '/' };

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: '*', allow: '/', disallow: '/api/' },
			...AI_SEARCH_BOTS.map((bot) => rule(bot, site.aiCrawlers.allowSearch)),
			...AI_TRAINING_BOTS.map((bot) =>
				rule(bot, site.aiCrawlers.allowTraining),
			),
		],
		sitemap: `${site.url}/sitemap.xml`,
	};
}
