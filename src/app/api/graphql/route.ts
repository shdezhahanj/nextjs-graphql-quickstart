import { createYogaServer } from '@/graphql/yoga';

const { handleRequest } = createYogaServer();

export {
	handleRequest as GET,
	handleRequest as POST,
	handleRequest as OPTIONS,
};
