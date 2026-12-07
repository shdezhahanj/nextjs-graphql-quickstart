import { expect, test } from '@playwright/test';

test.describe('home page', () => {
	test('has the quote in the server-rendered HTML (no JavaScript needed)', async ({
		request,
	}) => {
		const res = await request.get('/');
		const html = await res.text();
		expect(html).toMatch(/<blockquote[^>]*>[\s\S]*?\S[\s\S]*?<\/blockquote>/);
		expect(html).toContain('<cite');
		expect(html).toContain('<main');
	});

	test('keeps a landmark structure', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('main')).toBeVisible();
		await expect(page.getByRole('banner')).toBeVisible();
		await expect(page.getByRole('contentinfo')).toBeVisible();
		await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
	});

	test('"new quote" fetches another quote through GraphQL', async ({
		page,
	}) => {
		await page.goto('/');
		const requested = page.waitForResponse(
			(r) => r.url().includes('/api/graphql') && r.status() === 200,
		);
		await page.getByRole('button', { name: /new quote/i }).click();
		await requested;
		await expect(page.locator('blockquote')).toBeVisible();
	});

	test('lists the six capability cards', async ({ page }) => {
		await page.goto('/');
		const capabilities = page.locator(
			'section[aria-labelledby="capabilities-heading"]',
		);
		await expect(capabilities.getByRole('heading', { level: 3 })).toHaveCount(
			6,
		);
	});

	test('links to the privacy statement from the call to action', async ({
		page,
	}) => {
		await page.goto('/');
		await expect(
			page.getByRole('link', { name: 'Read our privacy statement' }),
		).toHaveAttribute('href', '/privacy');
	});
});
