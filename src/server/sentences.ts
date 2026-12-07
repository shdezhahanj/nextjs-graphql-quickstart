import prisma from '@/lib/prisma';

type SentenceQuery = Parameters<typeof prisma.sentence.findFirst>[0];
type SentenceSelection = Pick<NonNullable<SentenceQuery>, 'select'> & {
	include?: never;
};

/**
 * Returns one random sentence, or null when the table is empty.
 * Uses count() + a random skip so we never load every id into memory.
 * `query` is the Pothos select/include so GraphQL only loads requested fields.
 */
export const getRandomSentence = async (query?: SentenceSelection) => {
	const total = await prisma.sentence.count();

	if (total === 0) {
		return null;
	}

	const skip = Math.min(Math.floor(Math.random() * total), total - 1);

	return prisma.sentence.findFirst({
		...query,
		skip,
		orderBy: { id: 'asc' },
	});
};
