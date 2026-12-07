import { describe, expect, it } from 'vitest';
import { buildCsp } from './csp';

const directive = (csp: string, name: string) =>
	csp
		.split(';')
		.map((d) => d.trim())
		.find((d) => d.startsWith(`${name} `) || d === name);

describe('buildCsp', () => {
	const prod = buildCsp('NONCE123', false);
	const dev = buildCsp('NONCE123', true);

	it('is a single line without newlines', () => {
		expect(prod).not.toMatch(/\n/);
		expect(prod).not.toMatch(/\s{2,}/);
	});

	it('locks everything down by default', () => {
		expect(directive(prod, 'default-src')).toBe("default-src 'self'");
		expect(directive(prod, 'object-src')).toBe("object-src 'none'");
		expect(directive(prod, 'base-uri')).toBe("base-uri 'self'");
		expect(directive(prod, 'form-action')).toBe("form-action 'self'");
		expect(directive(prod, 'frame-ancestors')).toBe("frame-ancestors 'none'");
	});

	it('allows scripts only through the nonce and strict-dynamic', () => {
		const script = directive(prod, 'script-src');
		expect(script).toContain("'nonce-NONCE123'");
		expect(script).toContain("'strict-dynamic'");
		expect(script).not.toContain("'unsafe-inline'");
		expect(script).not.toContain("'unsafe-eval'");
	});

	it("adds 'unsafe-eval' to scripts in development only", () => {
		expect(directive(dev, 'script-src')).toContain("'unsafe-eval'");
		expect(directive(prod, 'script-src')).not.toContain("'unsafe-eval'");
	});

	it("uses the nonce for styles in production and 'unsafe-inline' in development", () => {
		expect(directive(prod, 'style-src')).toContain("'nonce-NONCE123'");
		expect(directive(prod, 'style-src')).not.toContain("'unsafe-inline'");
		expect(directive(dev, 'style-src')).toContain("'unsafe-inline'");
	});

	it('allows inline style attributes only (Next route announcer and next/image), never inline <style> blocks', () => {
		expect(directive(prod, 'style-src-attr')).toBe(
			"style-src-attr 'unsafe-inline'",
		);
		expect(directive(prod, 'style-src')).not.toContain("'unsafe-inline'");
	});

	it('only talks to itself and allows self-hosted fonts and images', () => {
		expect(directive(prod, 'connect-src')).toBe("connect-src 'self'");
		expect(directive(prod, 'font-src')).toBe("font-src 'self'");
		expect(directive(prod, 'img-src')).toContain("'self'");
	});

	it('upgrades insecure requests only when asked (plain http must keep working locally)', () => {
		expect(prod).not.toContain('upgrade-insecure-requests');
		expect(buildCsp('N', false, { upgradeInsecureRequests: true })).toContain(
			'upgrade-insecure-requests',
		);
	});
});
