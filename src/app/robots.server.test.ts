import { afterEach, describe, expect, it, vi } from 'vitest';
import { site } from '@/config/site';

const rulesFor = async () => {
	vi.resetModules();
	const robots = (await import('./robots')).default;
	const result = robots();
	return Array.isArray(result.rules) ? result.rules : [result.rules];
};

const SEARCH_BOTS = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];
const TRAINING_BOTS = [
	'GPTBot',
	'ClaudeBot',
	'Google-Extended',
	'CCBot',
	'Applebot-Extended',
];

const find = (rules: Awaited<ReturnType<typeof rulesFor>>, bot: string) =>
	rules.find((r) => [r.userAgent].flat().includes(bot));

describe('robots', () => {
	afterEach(() => {
		vi.doUnmock('@/config/site');
	});

	it('allows everyone by default and points to the sitemap', async () => {
		vi.resetModules();
		const result = (await import('./robots')).default();
		expect(result.sitemap).toBe(`${site.url}/sitemap.xml`);
		const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
		expect(find(rules, '*')).toMatchObject({ allow: '/' });
	});

	it('does not crawl the API', async () => {
		const rules = await rulesFor();
		expect(find(rules, '*')?.disallow).toContain('/api/');
	});

	it('allows AI search and training bots by default', async () => {
		const rules = await rulesFor();
		for (const bot of [...SEARCH_BOTS, ...TRAINING_BOTS]) {
			expect(find(rules, bot), bot).toMatchObject({ allow: '/' });
		}
	});

	it.each([
		[{ allowSearch: true, allowTraining: false }, SEARCH_BOTS, TRAINING_BOTS],
		[{ allowSearch: false, allowTraining: true }, TRAINING_BOTS, SEARCH_BOTS],
		[
			{ allowSearch: false, allowTraining: false },
			[],
			[...SEARCH_BOTS, ...TRAINING_BOTS],
		],
	])('follows site.aiCrawlers %j', async (aiCrawlers, allowed, blocked) => {
		vi.resetModules();
		vi.doMock('@/config/site', async (importOriginal) => {
			const mod = await importOriginal<typeof import('@/config/site')>();
			return { ...mod, site: { ...mod.site, aiCrawlers } };
		});
		const result = (await import('./robots')).default();
		const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
		for (const bot of allowed) {
			expect(find(rules, bot), bot).toMatchObject({ allow: '/' });
		}
		for (const bot of blocked) {
			expect(find(rules, bot), bot).toMatchObject({ disallow: '/' });
		}
	});
});
