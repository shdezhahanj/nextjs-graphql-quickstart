import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/config/site';
import { type LocaleType, routing } from '@/i18n/routing';
import { getNonce } from '@/lib/nonce';
import { absoluteUrl, buildMetadata, localizedPath } from '@/lib/seo';
import { PrivacyContent } from './_components/PrivacyContent';

interface IPageProps {
	params: Promise<{ locale: string }>;
}

export async function generateMetadata({
	params,
}: IPageProps): Promise<Metadata> {
	const { locale } = await params;
	return buildMetadata({
		locale: (hasLocale(routing.locales, locale)
			? locale
			: routing.defaultLocale) as LocaleType,
		path: '/privacy',
		titleKey: 'privacyTitle',
		descriptionKey: 'privacyDescription',
	});
}

export default async function PrivacyPage({ params }: IPageProps) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations('Metadata');
	const nonce = await getNonce();
	const url = absoluteUrl(localizedPath(locale as LocaleType, '/privacy'));

	return (
		<>
			<JsonLd
				nonce={nonce}
				data={{
					'@type': 'WebPage',
					'@id': `${url}#webpage`,
					url,
					name: t('privacyTitle'),
					description: t('privacyDescription'),
					inLanguage: locale,
					isPartOf: { '@id': `${site.url}/#website` },
				}}
			/>
			<PrivacyContent />
		</>
	);
}
