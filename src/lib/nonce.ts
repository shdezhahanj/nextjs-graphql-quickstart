import { headers } from 'next/headers';
import { site } from '@/config/site';

/**
 * The CSP nonce generated per request by `src/proxy.ts`.
 * Returns undefined when CSP is disabled (so the page can stay static).
 */
export const getNonce = async (): Promise<string | undefined> => {
	if (!site.security.csp) {
		return undefined;
	}
	return (await headers()).get('x-nonce') ?? undefined;
};
