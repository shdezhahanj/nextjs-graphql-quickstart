import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { STATIC_COLORS } from '@/config/colors';
import { site } from '@/config/site';
import { routing } from '@/i18n/routing';

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

interface IProps {
	params: Promise<{ locale: string }>;
}

export default async function Image({ params }: IProps) {
	const { locale: requested } = await params;
	const locale = hasLocale(routing.locales, requested)
		? requested
		: routing.defaultLocale;
	const t = await getTranslations({ locale, namespace: 'Metadata' });

	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				padding: 80,
				background: `linear-gradient(135deg, ${STATIC_COLORS.light.primary} 0%, ${STATIC_COLORS.light.accent} 100%)`,
				color: STATIC_COLORS.light.text,
			}}
		>
			<div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
				{site.name}
			</div>
			<div style={{ fontSize: 34, marginTop: 32, maxWidth: 900 }}>
				{t('siteDescription')}
			</div>
		</div>,
		{ ...size },
	);
}
