import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { FC } from 'react';
import { Icon } from '@/components';
import { site } from '@/config/site';
import { Link as I18nLink } from '@/i18n/routing';

export const Footer: FC = () => {
	const t = useTranslations('Footer');

	return (
		<footer className="flex w-full border-t border-t-br-regular bg-background-component py-6">
			<div className="mx-auto flex flex-wrap items-center justify-center gap-3 px-4">
				<span className="text-sm text-tx-secondary">
					{t('by', { name: site.author.name })}
				</span>
				<I18nLink
					href="/privacy"
					className="text-sm text-tx-secondary transition-colors hover:text-primary"
				>
					{t('privacy')}
				</I18nLink>
				{/* llms.txt is a static file at the root, so it is not locale-prefixed. */}
				<a
					href="/llms.txt"
					className="text-sm text-tx-secondary transition-colors hover:text-primary"
				>
					{t('forAi')}
				</a>
				<Link
					href={site.author.url}
					target="_blank"
					aria-label={t('websiteLabel')}
				>
					<Icon
						size="1.5em"
						name="Globe"
						className="text-tx-secondary transition-colors hover:text-primary"
					/>
				</Link>
				<Link
					href={site.social.github}
					target="_blank"
					aria-label={t('githubLabel')}
				>
					<Icon
						size="1.5em"
						name="GitHub"
						className="text-tx-secondary transition-colors hover:text-primary"
					/>
				</Link>
				<Link
					href={site.social.linkedin}
					target="_blank"
					aria-label={t('linkedinLabel')}
				>
					<Icon
						size="1.5em"
						name="LinkedIn"
						className="text-tx-secondary transition-colors hover:text-primary"
					/>
				</Link>
			</div>
		</footer>
	);
};
