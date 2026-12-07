export interface IHeader {
	key: string;
	value: string;
}

/**
 * Static security headers, applied to every route from next.config.ts.
 * The Content-Security-Policy is per-request (nonce) and lives in src/proxy.ts.
 */
export const securityHeaders: IHeader[] = [
	{
		key: 'Strict-Transport-Security',
		value: 'max-age=63072000; includeSubDomains',
	},
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
	{
		key: 'Permissions-Policy',
		value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
	},
	{ key: 'X-Frame-Options', value: 'DENY' },
];
