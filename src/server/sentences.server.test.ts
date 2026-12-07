import { beforeEach, describe, expect, it, vi } from 'vitest';
import prisma from '@/lib/prisma';
import { getRandomSentence } from './sentences';

vi.mock('@/lib/prisma', () => import('../../test/prisma-mock'));

const sentence = {
	id: 'b',
	quote: 'Q',
	author: 'A',
	createdAt: new Date(0),
	updatedAt: new Date(0),
};

describe('getRandomSentence', () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	it('returns null when the table is empty and does not query a row', async () => {
		vi.mocked(prisma.sentence.count).mockResolvedValue(0);

		await expect(getRandomSentence()).resolves.toBeNull();
		expect(prisma.sentence.findFirst).not.toHaveBeenCalled();
	});

	it('uses count + a random skip instead of loading every id', async () => {
		vi.mocked(prisma.sentence.count).mockResolvedValue(10);
		vi.mocked(prisma.sentence.findFirst).mockResolvedValue(sentence);
		vi.spyOn(Math, 'random').mockReturnValue(0.55);

		await expect(getRandomSentence()).resolves.toEqual(sentence);

		expect(prisma.sentence.findMany).not.toHaveBeenCalled();
		expect(prisma.sentence.findFirst).toHaveBeenCalledWith(
			expect.objectContaining({ skip: 5, orderBy: { id: 'asc' } }),
		);
	});

	it('never skips past the last row', async () => {
		vi.mocked(prisma.sentence.count).mockResolvedValue(3);
		vi.mocked(prisma.sentence.findFirst).mockResolvedValue(sentence);
		vi.spyOn(Math, 'random').mockReturnValue(0.9999999);

		await getRandomSentence();

		expect(prisma.sentence.findFirst).toHaveBeenCalledWith(
			expect.objectContaining({ skip: 2 }),
		);
	});

	it('forwards the Pothos query options (select/include)', async () => {
		vi.mocked(prisma.sentence.count).mockResolvedValue(1);
		vi.mocked(prisma.sentence.findFirst).mockResolvedValue(sentence);

		await getRandomSentence({ select: { id: true } });

		expect(prisma.sentence.findFirst).toHaveBeenCalledWith(
			expect.objectContaining({ select: { id: true }, skip: 0 }),
		);
	});
});
