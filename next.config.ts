import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { securityHeaders } from './src/config/security-headers';

const withNextIntl = createNextIntlPlugin();

export const nextConfig: NextConfig = {
	output: 'standalone',
	poweredByHeader: false,
	serverExternalPackages: ['pg', '@prisma/adapter-pg', '@prisma/client'],
	async headers() {
		return [{ source: '/:path*', headers: securityHeaders }];
	},
};

export default withNextIntl(nextConfig);
