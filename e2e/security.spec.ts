import { expect, test } from '@playwright/test';

test.describe('security headers', () => {
	test('are present on pages and x-powered-by is removed', async ({
		request,
	}) => {
		const res = await request.get('/');
		const headers = res.headers();

		expect(headers['x-powered-by']).toBeUndefined();
		expect(headers['strict-transport-security']).toMatch(/max-age=\d+/);
		expect(headers['x-content-type-options']).toBe('nosniff');
		expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
		expect(headers['x-frame-options']).toBe('DENY');
		expect(headers['permissions-policy']).toContain('camera=()');
		expect(headers['permissions-policy']).toContain('geolocation=()');
	});

	test('sends a nonce-based CSP', async ({ request }) => {
		const res = await request.get('/');
		const csp = res.headers()['content-security-policy'];
		expect(csp).toBeDefined();
		expect(csp).toMatch(/script-src[^;]*'nonce-[A-Za-z0-9+/=]+'/);
		expect(csp).toContain("'strict-dynamic'");
		expect(csp).toContain("object-src 'none'");
		expect(csp).toContain("frame-ancestors 'none'");
		expect(csp).not.toContain("'unsafe-eval'");
	});
});

test.describe('GraphQL endpoint in production', () => {
	const post = (query: string) => ({
		data: { query },
		headers: { 'content-type': 'application/json' },
	});

	test('serves normal queries', async ({ request }) => {
		const res = await request.post('/api/graphql', post('{ ok }'));
		expect(res.status()).toBe(200);
		expect((await res.json()).data.ok).toBe(true);
	});

	test('rejects introspection', async ({ request }) => {
		const res = await request.post(
			'/api/graphql',
			post('{ __schema { types { name } } }'),
		);
		const body = await res.json();
		expect(body.data).toBeUndefined();
		expect(JSON.stringify(body.errors)).toMatch(/introspection/i);
	});

	test('does not serve GraphiQL', async ({ request }) => {
		const res = await request.get('/api/graphql', {
			headers: { accept: 'text/html' },
		});
		expect(res.headers()['content-type'] ?? '').not.toContain('text/html');
	});
});

test('privacy page states there are no trackers', async ({ page }) => {
	await page.goto('/privacy');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	const cookies = await page.context().cookies();
	expect(cookies).toHaveLength(0);
});

for (const path of ['/', '/nl', '/privacy']) {
	test(`no CSP violations or third-party requests on ${path}`, async ({
		page,
		baseURL,
	}) => {
		const problems: string[] = [];
		const external: string[] = [];
		page.on('console', (msg) => {
			if (/content security policy/i.test(msg.text())) {
				problems.push(msg.text());
			}
		});
		page.on('request', (req) => {
			const url = new URL(req.url());
			if (
				!url.protocol.startsWith('http') ||
				url.origin === new URL(baseURL ?? '').origin
			) {
				return;
			}
			external.push(req.url());
		});

		await page.goto(path);
		await page.waitForLoadState('networkidle');

		expect(problems).toEqual([]);
		expect(external).toEqual([]);
	});
}
