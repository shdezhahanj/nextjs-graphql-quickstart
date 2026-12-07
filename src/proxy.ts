import { NextRequest, type NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { site } from '@/config/site';
import { buildCsp } from '@/lib/csp';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest): NextResponse {
	if (!site.security.csp) {
		return handleI18nRouting(request);
	}

	const nonce = btoa(crypto.randomUUID());
	const csp = buildCsp(nonce, process.env.NODE_ENV === 'development', {
		upgradeInsecureRequests: site.url.startsWith('https:'),
	});

	// Forward the nonce + CSP to the app (Next reads the CSP request header to
	// stamp its own scripts), then let next-intl do the locale routing.
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set('x-nonce', nonce);
	requestHeaders.set('Content-Security-Policy', csp);

	const response = handleI18nRouting(
		new NextRequest(request, { headers: requestHeaders }),
	);
	response.headers.set('Content-Security-Policy', csp);

	return response;
}

export const config = {
	matcher: ['/', '/(nl|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};
