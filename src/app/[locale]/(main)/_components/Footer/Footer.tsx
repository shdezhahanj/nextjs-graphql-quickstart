import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { FC } from 'react';
import { Icon } from '@/components';
import { Link as I18nLink } from '@/i18n/routing';

export const Footer: FC = () => {
	const t = useTranslations('Footer');

	return (
		<footer className="flex w-full border-t border-t-br-regular bg-background-component py-6">
			<div className="mx-auto flex items-center gap-3">
				<span className="text-sm text-gray-500">By: Shekoofeh Dezhahanj</span>
				<I18nLink
					href="/privacy"
					className="text-sm text-gray-500 hover:text-primary transition-colors"
				>
					{t('privacy')}
				</I18nLink>
				<Link
					href="http://shekoofehdezhahanj.com"
					target="_blank"
					aria-label="Personal website"
				>
					<Icon
						size="1.5em"
						name="Globe"
						className="text-gray-500 hover:text-primary transition-colors"
					/>
				</Link>
				<Link
					href="https://github.com/shdezhahanj"
					target="_blank"
					aria-label="GitHub"
				>
					<Icon
						size="1.5em"
						name="GitHub"
						className="text-gray-500 hover:text-primary transition-colors"
					/>
				</Link>
				<Link
					href="https://linkedin.com/in/shekoofeh-dezhahanj"
					target="_blank"
					aria-label="LinkedIn"
				>
					<Icon
						size="1.5em"
						name="LinkedIn"
						className="text-gray-500 hover:text-primary transition-colors"
					/>
				</Link>
			</div>
		</footer>
	);
};
