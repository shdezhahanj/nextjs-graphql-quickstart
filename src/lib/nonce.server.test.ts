import { beforeEach, describe, expect, it, vi } from 'vitest';

const get = vi.fn();
vi.mock('next/headers', () => ({ headers: async () => ({ get }) }));

const load = async (csp: boolean) => {
	vi.resetModules();
	vi.doMock('@/config/site', async (importOriginal) => {
		const mod = await importOriginal<typeof import('@/config/site')>();
		return { ...mod, site: { ...mod.site, security: { csp } } };
	});
	return (await import('./nonce')).getNonce;
};

describe('getNonce', () => {
	beforeEach(() => {
		get.mockReset();
	});

	it('returns the nonce set by the proxy', async () => {
		get.mockReturnValue('abc');
		expect(await (await load(true))()).toBe('abc');
		expect(get).toHaveBeenCalledWith('x-nonce');
	});

	it('returns undefined when the header is missing', async () => {
		get.mockReturnValue(null);
		expect(await (await load(true))()).toBeUndefined();
	});

	it('does not read headers (staying static) when CSP is disabled', async () => {
		expect(await (await load(false))()).toBeUndefined();
		expect(get).not.toHaveBeenCalled();
	});
});
