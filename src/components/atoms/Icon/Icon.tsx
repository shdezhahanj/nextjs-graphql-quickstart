import type { FC, SVGProps } from 'react';
import { Icons } from './Icons';

export type AvailableIcons = keyof typeof Icons;

export type IIcon = {
	name: AvailableIcons;
	/**
	 * Accessible name for a meaningful icon. Leave it out for a decorative icon,
	 * which is then hidden from assistive technology.
	 */
	label?: string;
	size?: string;
	className?: string;
} & SVGProps<SVGSVGElement>;

export const Icon: FC<IIcon> = ({
	name,
	label,
	size = '1em',
	className,
	...rest
}) => {
	const sizes = { width: size, height: size };
	const access = label
		? { role: 'img', 'aria-label': label }
		: { 'aria-hidden': true };
	const IconName = Icons[name];
	return <IconName className={className} {...sizes} {...access} {...rest} />;
};
