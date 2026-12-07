import { STATIC_COLORS } from './colors';
import { env } from './env';

/**
 * The one per-project configuration. When forking this base, change the
 * values here (or run the `bootstrap-project` Claude skill).
 */
export const site = {
	name: 'Next.js GraphQL Quickstart',
	/** Canonical origin, from NEXT_PUBLIC_SITE_URL (falls back to localhost). */
	url: env.siteUrl,
	author: {
		name: 'Shekoofeh Dezhahanj',
		url: 'https://shekoofehdezhahanj.com',
	},
	organization: {
		name: 'Next.js GraphQL Quickstart',
		logo: '/assets/img/icon-512x512.png',
	},
	social: {
		github: 'https://github.com/shdezhahanj',
		repository: 'https://github.com/shdezhahanj/nextjs-graphql-quickstart',
		linkedin: 'https://linkedin.com/in/shekoofeh-dezhahanj',
		/** Twitter/X handle including the @, or empty when there is none. */
		twitter: '',
	},
	themeColor: {
		light: STATIC_COLORS.light.background,
		dark: STATIC_COLORS.dark.background,
	},
	/** AI crawler policy used by robots.txt. */
	aiCrawlers: {
		/** AI search / answer engines (OAI-SearchBot, Claude-SearchBot, PerplexityBot). */
		allowSearch: true,
		/** Model training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended). */
		allowTraining: true,
	},
	security: {
		/** Nonce-based Content-Security-Policy. Forces dynamic rendering. */
		csp: true,
	},
} as const;

export type SiteConfig = typeof site;
