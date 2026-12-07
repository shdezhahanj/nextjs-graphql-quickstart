import { describe, expect, it, vi } from 'vitest';
import { createYogaServer } from './yoga';

vi.mock('@/lib/prisma', () => import('../../test/prisma-mock'));

const post = (
	yoga: ReturnType<typeof createYogaServer>,
	query: string,
	headers: Record<string, string> = {},
) =>
	yoga.fetch('http://localhost/api/graphql', {
		method: 'POST',
		headers: { 'content-type': 'application/json', ...headers },
		body: JSON.stringify({ query }),
	});

describe('createYogaServer', () => {
	it('answers queries on /api/graphql', async () => {
		const yoga = createYogaServer({ isDev: false });
		const res = await post(yoga, '{ ok }');
		expect(res.status).toBe(200);
		expect(await res.json()).toEqual({ data: { ok: true } });
	});

	describe('in production', () => {
		const yoga = createYogaServer({ isDev: false });

		it('rejects introspection queries', async () => {
			const res = await post(yoga, '{ __schema { types { name } } }');
			const body = await res.json();
			expect(body.data).toBeUndefined();
			expect(body.errors?.[0]?.message).toMatch(/introspection/i);
		});

		it('does not serve GraphiQL to browsers', async () => {
			const res = await yoga.fetch('http://localhost/api/graphql', {
				headers: { accept: 'text/html' },
			});
			expect(res.headers.get('content-type') ?? '').not.toContain('text/html');
		});
	});

	describe('in development', () => {
		const yoga = createYogaServer({ isDev: true });

		it('allows introspection', async () => {
			const res = await post(yoga, '{ __schema { queryType { name } } }');
			const body = await res.json();
			expect(body.data.__schema.queryType.name).toBe('Query');
		});

		it('serves GraphiQL to browsers', async () => {
			const res = await yoga.fetch('http://localhost/api/graphql', {
				headers: { accept: 'text/html' },
			});
			expect(res.headers.get('content-type')).toContain('text/html');
		});
	});
});
