import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRandomSentence } from '@/server/sentences';
import { createYogaServer } from '../yoga';

vi.mock('@/lib/prisma', () => import('../../../test/prisma-mock'));
vi.mock('@/server/sentences', () => ({ getRandomSentence: vi.fn() }));

const yoga = createYogaServer({ isDev: false });
const query = '{ sentence { id quote author } }';

const run = async () => {
	const res = await yoga.fetch('http://localhost/api/graphql', {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ query }),
	});
	return res.json();
};

describe('Query.sentence', () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	it('returns the random sentence from the data layer', async () => {
		vi.mocked(getRandomSentence).mockResolvedValue({
			id: '1',
			quote: 'Stay hungry',
			author: 'Jobs',
		} as never);

		expect(await run()).toEqual({
			data: { sentence: { id: '1', quote: 'Stay hungry', author: 'Jobs' } },
		});
	});

	it('returns null when there are no sentences', async () => {
		vi.mocked(getRandomSentence).mockResolvedValue(null);
		expect(await run()).toEqual({ data: { sentence: null } });
	});

	it('masks unexpected errors instead of leaking them', async () => {
		vi.mocked(getRandomSentence).mockRejectedValue(new Error('db password x'));
		const body = await run();
		expect(JSON.stringify(body)).not.toContain('db password x');
		expect(body.errors).toHaveLength(1);
	});
});
