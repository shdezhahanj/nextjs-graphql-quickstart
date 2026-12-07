import { builder } from '@/graphql/builder';
import { getRandomSentence } from '@/server/sentences';

builder.prismaObject('Sentence', {
	fields: (t) => ({
		id: t.exposeID('id'),
		quote: t.exposeString('quote', { nullable: true }),
		author: t.exposeString('author', { nullable: true }),
	}),
});

builder.queryField('sentence', (t) =>
	t.prismaField({
		type: 'Sentence',
		nullable: true,
		resolve: (query) => getRandomSentence(query),
	}),
);
