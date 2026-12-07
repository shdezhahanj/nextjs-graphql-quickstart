import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
	// Printed from the Pothos builder by `npm run schema:print` and checked by schema.server.test.ts.
	schema: 'src/graphql/schema.graphql',
	// Client documents: every gql tag under src/graphql/gql.
	documents: ['src/graphql/gql/**/*.ts'],
	generates: {
		// Git-ignored (see /src/generated), like the Prisma client. Regenerated on install and by `npm run codegen`.
		'src/generated/graphql.ts': {
			plugins: ['typescript', 'typescript-operations'],
			config: {
				// The Date scalar is a JS Date on the server but travels as an ISO string, so clients see a string.
				scalars: { Date: 'string' },
				strictScalars: true,
			},
		},
	},
};

export default config;
