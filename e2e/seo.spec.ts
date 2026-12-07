import { expect, test } from '@playwright/test';

const locales = [
	{ locale: 'en', path: '/', htmlLang: 'en' },
	{ locale: 'nl', path: '/nl', htmlLang: 'nl' },
] as const;

for (const { locale, path, htmlLang } of locales) {
	test.describe(`SEO (${locale})`, () => {
		test('has localized metadata, canonical, hreflang, OG and JSON-LD', async ({
			page,
		}) => {
			await page.goto(path);

			await expect(page.locator('html')).toHaveAttribute('lang', htmlLang);
			await expect(page).toHaveTitle(/\S+/);

			const description = page.locator('meta[name="description"]');
			await expect(description).toHaveAttribute('content', /.{40,}/);

			const canonical = await page
				.locator('link[rel="canonical"]')
				.getAttribute('href');
			expect(canonical).toMatch(/^https?:\/\//);

			for (const lang of ['en', 'nl', 'x-default']) {
				await expect(
					page.locator(`link[rel="alternate"][hreflang="${lang}"]`),
				).toHaveCount(1);
			}

			await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
			await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
			await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);

			const jsonLd = await page
				.locator('script[type="application/ld+json"]')
				.allTextContents();
			expect(jsonLd.length).toBeGreaterThan(0);
			const types = jsonLd.map((raw) => JSON.parse(raw)['@type']);
			expect(types).toEqual(expect.arrayContaining(['WebSite', 'WebPage']));
		});
	});
}

test.describe('crawler files', () => {
	test('robots.txt points to the sitemap and lists AI crawlers', async ({
		request,
	}) => {
		const res = await request.get('/robots.txt');
		expect(res.status()).toBe(200);
		const body = await res.text();
		expect(body).toContain('User-Agent: *');
		expect(body).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
		expect(body).toContain('GPTBot');
		expect(body).toContain('Claude-SearchBot');
	});

	test('sitemap.xml lists every locale with alternates', async ({
		request,
	}) => {
		const res = await request.get('/sitemap.xml');
		expect(res.status()).toBe(200);
		const body = await res.text();
		expect(body).toContain('<urlset');
		expect(body).toContain('hreflang="nl"');
		expect(body).toContain('/privacy');
	});

	test('llms.txt is markdown with a title and links', async ({ request }) => {
		const res = await request.get('/llms.txt');
		expect(res.status()).toBe(200);
		expect(res.headers()['content-type']).toContain('text/plain');
		const body = await res.text();
		expect(body).toMatch(/^# \S+/);
		expect(body).toMatch(/\]\(https?:\/\//);
	});

	test('opengraph image renders', async ({ request }) => {
		const res = await request.get('/opengraph-image');
		expect(res.status()).toBe(200);
		expect(res.headers()['content-type']).toContain('image/png');
	});
});

test('not-found pages are not indexed', async ({ page }) => {
	const res = await page.goto('/does-not-exist');
	expect(res?.status()).toBe(404);
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
		'content',
		/noindex/,
	);
});
