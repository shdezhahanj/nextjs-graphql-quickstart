import { describe, expect, it } from 'vitest';
import { securityHeaders } from './security-headers';

const value = (key: string) =>
	securityHeaders.find((h) => h.key.toLowerCase() === key.toLowerCase())?.value;

describe('securityHeaders', () => {
	it('enforces HTTPS with HSTS for at least a year', () => {
		const hsts = value('Strict-Transport-Security') ?? '';
		const maxAge = Number(/max-age=(\d+)/.exec(hsts)?.[1]);
		expect(maxAge).toBeGreaterThanOrEqual(31536000);
		expect(hsts).toContain('includeSubDomains');
	});

	it('prevents MIME sniffing and framing', () => {
		expect(value('X-Content-Type-Options')).toBe('nosniff');
		expect(value('X-Frame-Options')).toBe('DENY');
	});

	it('limits referrer data', () => {
		expect(value('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
	});

	it('disables powerful browser features and interest-based tracking', () => {
		const policy = value('Permissions-Policy') ?? '';
		for (const feature of [
			'camera=()',
			'microphone=()',
			'geolocation=()',
			'browsing-topics=()',
		]) {
			expect(policy).toContain(feature);
		}
	});
});
