import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

const load = async (csp: boolean) => {
	vi.resetModules();
	vi.doMock('@/config/site', async (importOriginal) => {
		const mod = await importOriginal<typeof import('@/config/site')>();
		return { ...mod, site: { ...mod.site, security: { csp } } };
	});
	return import('./proxy');
};

const request = (path = '/') => new NextRequest(`http://localhost:3000${path}`);

describe('proxy', () => {
	afterEach(() => {
		vi.doUnmock('@/config/site');
	});

	it('sets a nonce-based Content-Security-Policy when CSP is enabled', async () => {
		const { default: proxy } = await load(true);
		const res = proxy(request('/'));
		const csp = res.headers.get('content-security-policy') ?? '';
		expect(csp).toMatch(/script-src [^;]*'nonce-[^']+'/);
		expect(csp).toContain("'strict-dynamic'");
	});

	it('forwards the nonce and CSP to the app as request headers', async () => {
		const { default: proxy } = await load(true);
		const res = proxy(request('/'));
		const nonce = /'nonce-([^']+)'/.exec(
			res.headers.get('content-security-policy') ?? '',
		)?.[1];
		expect(nonce).toBeTruthy();
		expect(res.headers.get('x-middleware-request-x-nonce')).toBe(nonce);
		expect(
			res.headers.get('x-middleware-request-content-security-policy'),
		).toBe(res.headers.get('content-security-policy'));
	});

	it('generates a fresh nonce per request', async () => {
		const { default: proxy } = await load(true);
		const a = proxy(request('/')).headers.get('content-security-policy');
		const b = proxy(request('/')).headers.get('content-security-policy');
		expect(a).not.toBe(b);
	});

	it('still performs locale routing (rewrites / to the default locale)', async () => {
		const { default: proxy } = await load(true);
		const res = proxy(request('/'));
		expect(res.headers.get('x-middleware-rewrite')).toContain('/en');
	});

	it('does not set a CSP when disabled in the site config', async () => {
		const { default: proxy } = await load(false);
		const res = proxy(request('/'));
		expect(res.headers.get('content-security-policy')).toBeNull();
		expect(res.headers.get('x-middleware-request-x-nonce')).toBeNull();
	});

	it('excludes the API, Next internals and files with extensions from the matcher', async () => {
		const { config } = await load(true);
		const catchAll = config.matcher.find((m: string) => m.includes('?!'));
		expect(catchAll).toContain('api');
		expect(catchAll).toContain('_next');
		expect(catchAll).toContain('.*\\..*');
	});
});
