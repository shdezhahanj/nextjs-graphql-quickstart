import { describe, expect, it } from 'vitest';
import { nextConfig } from '../../next.config';

describe('next.config', () => {
	it('does not advertise the framework via x-powered-by', () => {
		expect(nextConfig.poweredByHeader).toBe(false);
	});

	it('applies the security headers to every route', async () => {
		const rules = (await nextConfig.headers?.()) ?? [];
		const all = rules.find((r) => r.source === '/:path*');
		const keys = all?.headers.map((h) => h.key);
		expect(keys).toEqual(
			expect.arrayContaining([
				'Strict-Transport-Security',
				'X-Content-Type-Options',
				'Referrer-Policy',
				'Permissions-Policy',
				'X-Frame-Options',
			]),
		);
	});
});
