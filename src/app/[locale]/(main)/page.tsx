import classNames from 'classnames';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Icon, Typography } from '@/components';
import { defaultButtonClasses } from '@/components/atoms/Button/Button';
import { FeatureCard } from '@/components/molecules/FeatureCard/FeatureCard';
import IconBox from '@/components/molecules/IconBox/IconBox';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/config/site';
import { Link as I18nLink, type LocaleType, routing } from '@/i18n/routing';
import { getNonce } from '@/lib/nonce';
import { absoluteUrl, buildMetadata, localizedPath } from '@/lib/seo';
import { getRandomSentence } from '@/server/sentences';
import { CAPABILITIES, FEATURES, STAGGER_CLASSES } from '@/utils/constants';
import { QuoteRefresh } from './_components/QuoteRefresh/QuoteRefresh';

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
		path: '/',
		titleKey: 'homeTitle',
		descriptionKey: 'homeDescription',
	});
}

const loadQuote = async () => {
	try {
		return await getRandomSentence({
			select: { id: true, quote: true, author: true },
		});
	} catch (error) {
		console.error('Could not load a quote', error);
		return null;
	}
};

export default async function HomePage({ params }: IPageProps) {
	const { locale } = await params;
	setRequestLocale(locale);
	// A fresh quote on every request, so opt out of static prerendering.
	await connection();

	const t = await getTranslations('HomePage');
	const tMeta = await getTranslations('Metadata');
	const nonce = await getNonce();
	const quote = await loadQuote();

	return (
		<div className="mx-auto flex w-full max-w-5xl flex-col">
			<JsonLd
				nonce={nonce}
				data={{
					'@type': 'WebPage',
					'@id': `${absoluteUrl(localizedPath(locale as LocaleType, '/'))}#webpage`,
					url: absoluteUrl(localizedPath(locale as LocaleType, '/')),
					name: tMeta('homeTitle'),
					description: tMeta('homeDescription'),
					inLanguage: locale,
					isPartOf: { '@id': `${site.url}/#website` },
				}}
			/>

			{/* Hero Section */}
			<section
				aria-labelledby="hero-heading"
				className="flex w-full items-center justify-center px-6 py-16"
			>
				<div className="mx-auto flex w-full flex-col items-center gap-8 text-center">
					<div className="inline-flex items-center gap-2 rounded-full border border-br-regular bg-background-component px-4 py-2 text-sm font-medium">
						<span className="relative flex h-2 w-2" aria-hidden="true">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
						</span>
						{t('badge')}
					</div>

					<div className="flex flex-col gap-6">
						<div className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
							<Typography.Title
								level="h1"
								id="hero-heading"
								className="text-5xl font-bold sm:text-6xl lg:text-7xl"
							>
								{t('title')}
							</Typography.Title>
						</div>

						<Typography.Paragraph className="mx-auto max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl">
							{t('description')}
						</Typography.Paragraph>
					</div>

					<div className="flex flex-col gap-4 sm:flex-row">
						<a
							href={site.social.repository}
							target="_blank"
							className={classNames(
								'cursor-pointer justify-center gap-3 transition-all hover:scale-105 hover:shadow-xl',
								defaultButtonClasses.contained.primary,
							)}
							rel="noreferrer"
						>
							<Icon name="GitHub" className="my-auto" size="1.3em" />
							<span className="my-auto font-semibold">{t('viewSource')}</span>
						</a>
					</div>
				</div>
			</section>

			{/* Quote Section: rendered on the server so crawlers see it */}
			<section aria-labelledby="quote-heading" className="w-full px-6 py-12">
				<h2 id="quote-heading" className="sr-only">
					{t('quoteHeading')}
				</h2>
				<div className="mx-auto w-full">
					<QuoteRefresh initialQuote={quote} />
				</div>
			</section>

			{/* Capabilities Section: the features this template ships with */}
			<section
				aria-labelledby="capabilities-heading"
				className="w-full px-6 py-16"
			>
				<div className="mx-auto w-full max-w-6xl">
					<div className="mb-12 flex flex-col items-center gap-4 text-center">
						<Typography.Title
							level="h2"
							id="capabilities-heading"
							className="text-3xl font-bold sm:text-4xl lg:text-5xl"
						>
							{t('capabilitiesTitle')}
						</Typography.Title>
						<Typography.Paragraph className="mx-auto max-w-2xl text-base text-text-secondary sm:text-lg">
							{t('capabilitiesDescription')}
						</Typography.Paragraph>
					</div>

					<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
						{CAPABILITIES.map((item, index) => (
							<li
								key={item.id}
								className={classNames(
									'animate-fade-in [animation-fill-mode:backwards]',
									STAGGER_CLASSES[index],
								)}
							>
								<FeatureCard
									icon={item.icon}
									title={t(`capabilities.${item.key}.title`)}
									description={t(`capabilities.${item.key}.description`)}
								/>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* Tech Stack Section */}
			<section
				aria-labelledby="tech-stack-heading"
				className="w-full px-6 py-16"
			>
				<div className="mx-auto w-full max-w-6xl">
					<div className="mb-12 flex flex-col items-center gap-4 text-center">
						<Typography.Title
							level="h2"
							id="tech-stack-heading"
							className="text-3xl font-bold sm:text-4xl lg:text-5xl"
						>
							{t('techStack')}
						</Typography.Title>
						<Typography.Paragraph className="mx-auto max-w-2xl text-base text-text-secondary sm:text-lg">
							{t('techStackDescription')}
						</Typography.Paragraph>
					</div>

					<ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
						{FEATURES.map((item, index) => (
							<li
								key={item.id}
								className={classNames(
									'animate-fade-in [animation-fill-mode:backwards]',
									STAGGER_CLASSES[index],
								)}
							>
								<IconBox icon={item.icon} title={item.title} />
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* CTA Section */}
			<section aria-labelledby="cta-heading" className="w-full px-6 py-16">
				<div className="mx-auto w-full rounded-2xl border border-br-regular bg-background-component p-12 text-center">
					<div className="flex flex-col items-center gap-6">
						<Typography.Title
							level="h3"
							id="cta-heading"
							className="text-2xl font-bold sm:text-3xl"
						>
							{t('readyToStart')}
						</Typography.Title>
						<Typography.Paragraph className="mx-auto max-w-xl text-text-secondary">
							{t('readyDescription')}
						</Typography.Paragraph>
						<div className="flex flex-col gap-4 sm:flex-row">
							<a
								href={site.social.repository}
								target="_blank"
								className={classNames(
									'cursor-pointer justify-center gap-3 transition-all hover:scale-105 hover:shadow-xl',
									defaultButtonClasses.contained.primary,
								)}
								rel="noreferrer"
							>
								<Icon name="GitHub" className="my-auto" size="1.3em" />
								<span className="my-auto font-semibold">
									{t('starOnGitHub')}
								</span>
							</a>
							<I18nLink
								href="/privacy"
								className={classNames(
									'cursor-pointer justify-center gap-3 transition-all hover:scale-105',
									defaultButtonClasses.outlined.primary,
								)}
							>
								{t('privacyCta')}
							</I18nLink>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
