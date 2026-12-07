import { useTranslations } from 'next-intl';
import type { FC } from 'react';
import { Typography } from '@/components';

const SECTIONS = ['cookies', 'fonts', 'data', 'analytics'] as const;

export const PrivacyContent: FC = () => {
	const t = useTranslations('Privacy');

	return (
		<article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-16">
			<header className="flex flex-col gap-4">
				<Typography.Title level="h1" className="text-4xl font-bold">
					{t('title')}
				</Typography.Title>
				<Typography.Paragraph className="text-lg text-text-secondary">
					{t('intro')}
				</Typography.Paragraph>
			</header>

			{SECTIONS.map((section) => (
				<section
					key={section}
					aria-labelledby={`privacy-${section}`}
					className="flex flex-col gap-3"
				>
					<Typography.Title level="h2" id={`privacy-${section}`}>
						{t(`${section}Title`)}
					</Typography.Title>
					<Typography.Paragraph className="leading-relaxed">
						{t(`${section}Body`)}
					</Typography.Paragraph>
				</section>
			))}
		</article>
	);
};
