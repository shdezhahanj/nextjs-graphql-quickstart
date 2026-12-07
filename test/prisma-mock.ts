import { vi } from 'vitest';

/**
 * Shared Prisma mock. In a test file call
 *   vi.mock('@/lib/prisma', () => import('../../test/prisma-mock'));
 * (adjust the relative path) and then `import prisma from '@/lib/prisma'`
 * to configure return values: `vi.mocked(prisma.sentence.count).mockResolvedValue(3)`.
 */
const prisma = {
	sentence: {
		count: vi.fn(),
		findMany: vi.fn(),
		findFirst: vi.fn(),
		findUnique: vi.fn(),
	},
};

export default prisma;
