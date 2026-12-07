import { useDisableIntrospection } from '@graphql-yoga/plugin-disable-introspection';
import { createYoga } from 'graphql-yoga';
import { schema } from '@/graphql/schema';

export interface INextContext {
	params: Promise<Record<string, string>>;
}

interface IOptions {
	/** GraphiQL and introspection are only enabled in development. */
	isDev?: boolean;
}

export const createYogaServer = ({
	isDev = process.env.NODE_ENV === 'development',
}: IOptions = {}) =>
	createYoga<INextContext>({
		schema,
		graphqlEndpoint: '/api/graphql',
		fetchAPI: { Response },
		graphiql: isDev,
		// Default masking stays on; originalError details only leak in dev.
		maskedErrors: { isDev },
		plugins: [useDisableIntrospection({ isDisabled: () => !isDev })],
	});
