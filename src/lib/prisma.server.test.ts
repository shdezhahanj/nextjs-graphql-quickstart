import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const adapterCtor = vi.fn();
const clientCtor = vi.fn();
const extendsMock = vi.fn(() => 'extended-client');

vi.mock('@prisma/adapter-pg', () => ({
	PrismaPg: class {
		constructor(opts: unknown) {
			adapterCtor(opts);
		}
	},
}));
vi.mock('@prisma/extension-accelerate', () => ({
	withAccelerate: () => 'accelerate-ext',
}));
vi.mock('@/generated/prisma/client', () => ({
	PrismaClient: class {
		$extends = extendsMock;
		constructor(opts: unknown) {
			clientCtor(opts);
		}
	},
}));

const load = async () => {
	vi.resetModules();
	return (await import('./prisma')).default;
};

describe('prisma singleton', () => {
	const original = { ...process.env };

	beforeEach(() => {
		vi.clearAllMocks();
		(globalThis as { prismaGlobal?: unknown }).prismaGlobal = undefined;
		delete process.env.PRISMA_ACCELERATE_URL;
		delete process.env.DATABASE_URL;
	});
	afterEach(() => {
		process.env = { ...original };
	});

	it('throws a clear error when DATABASE_URL is missing', async () => {
		await expect(load()).rejects.toThrow('DATABASE_URL is not set');
	});

	it('uses the pg adapter with DATABASE_URL', async () => {
		process.env.DATABASE_URL = 'postgresql://u:p@localhost:5432/db';
		await load();
		expect(adapterCtor).toHaveBeenCalledWith({
			connectionString: 'postgresql://u:p@localhost:5432/db',
		});
		expect(clientCtor).toHaveBeenCalledTimes(1);
	});

	it('prefers Prisma Accelerate when PRISMA_ACCELERATE_URL is set', async () => {
		process.env.PRISMA_ACCELERATE_URL = 'prisma://accelerate';
		const client = await load();
		expect(clientCtor).toHaveBeenCalledWith({
			accelerateUrl: 'prisma://accelerate',
		});
		expect(extendsMock).toHaveBeenCalledWith('accelerate-ext');
		expect(client).toBe('extended-client');
	});

	it('caches the client on globalThis outside production', async () => {
		process.env.DATABASE_URL = 'postgresql://u:p@localhost:5432/db';
		const first = await load();
		expect((globalThis as { prismaGlobal?: unknown }).prismaGlobal).toBe(first);
	});
});
