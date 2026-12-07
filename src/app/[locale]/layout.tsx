import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { GeistSans } from 'geist/font/sans';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/config/site';
import { type LocaleType, routing } from '@/i18n/routing';
import { getNonce } from '@/lib/nonce';
import { absoluteUrl, buildRootMetadata, localizedPath } from '@/lib/seo';
import { Providers } from '@/providers';

interface LayoutProps {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: site.themeColor.light },
		{ media: '(prefers-color-scheme: dark)', color: site.themeColor.dark },
	],
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: LayoutProps): Promise<Metadata> {
	const { locale } = await params;
	return buildRootMetadata(
		hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
	);
}

export default async function RootLayout({ children, params }: LayoutProps) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const messages = await getMessages();
	const nonce = await getNonce();
	const homeUrl = absoluteUrl(localizedPath(locale as LocaleType, '/'));

	return (
		<html lang={locale} className={`${GeistSans.variable} antialiased`}>
			<body>
				<JsonLd
					nonce={nonce}
					data={{
						'@type': 'WebSite',
						'@id': `${site.url}/#website`,
						name: site.name,
						url: homeUrl,
						inLanguage: locale,
						publisher: { '@id': `${site.url}/#organization` },
					}}
				/>
				<JsonLd
					nonce={nonce}
					data={{
						'@type': 'Organization',
						'@id': `${site.url}/#organization`,
						name: site.organization.name,
						url: site.url,
						logo: absoluteUrl(site.organization.logo),
						sameAs: [site.social.github, site.social.linkedin],
					}}
				/>
				<Providers>
					<NextIntlClientProvider messages={messages}>
						{children}
					</NextIntlClientProvider>
				</Providers>
			</body>
		</html>
	);
}
