interface ICspOptions {
	/** Adds `upgrade-insecure-requests`. Only enable behind HTTPS. */
	upgradeInsecureRequests?: boolean;
}

/**
 * Builds the Content-Security-Policy for one request.
 * Follows the Next.js nonce guide: scripts run through the per-request nonce
 * plus 'strict-dynamic'; 'unsafe-eval' and inline styles are dev-only (React
 * debugging and HMR).
 */
export const buildCsp = (
	nonce: string,
	isDev: boolean,
	{ upgradeInsecureRequests = false }: ICspOptions = {},
): string => {
	const directives = [
		"default-src 'self'",
		`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
		`style-src 'self' ${isDev ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
		// Style *attributes* only: Next's route announcer and next/image set them.
		"style-src-attr 'unsafe-inline'",
		"img-src 'self' blob: data:",
		"font-src 'self'",
		"connect-src 'self'",
		"object-src 'none'",
		"base-uri 'self'",
		"form-action 'self'",
		"frame-ancestors 'none'",
		...(upgradeInsecureRequests ? ['upgrade-insecure-requests'] : []),
	];

	return directives.join('; ');
};
