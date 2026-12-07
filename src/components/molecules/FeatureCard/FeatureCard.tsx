import type { FC } from 'react';
import { type AvailableIcons, Icon } from '@/components/atoms/Icon/Icon';
import { Typography } from '@/components/atoms/Typography/Typography';

interface IProps {
	icon: AvailableIcons;
	title: string;
	description: string;
}

/** A capability card: decorative icon, a heading and a short description. */
export const FeatureCard: FC<IProps> = ({ icon, title, description }) => {
	return (
		<article className="group relative flex h-full flex-col gap-4 rounded-xl border border-br-regular bg-background-component p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
			<div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
			<Icon
				name={icon}
				size="2.5em"
				aria-hidden="true"
				className="relative z-content text-primary transition-transform duration-300 group-hover:scale-110"
			/>
			<Typography.Title
				level="h3"
				className="relative z-content text-lg font-semibold"
			>
				{title}
			</Typography.Title>
			<Typography.Paragraph className="relative z-content text-sm leading-relaxed text-tx-secondary">
				{description}
			</Typography.Paragraph>
		</article>
	);
};
