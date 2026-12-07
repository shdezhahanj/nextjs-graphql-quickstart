import type { IFeature } from '@/types/global';

export const LANGUAGES = [
	{
		text: 'EN',
		value: 'en',
	},
	{
		text: 'NL',
		value: 'nl',
	},
];

export const FEATURES: IFeature[] = [
	{
		id: 1,
		icon: 'NextJs',
		title: 'Next.js 16',
	},
	{
		id: 2,
		icon: 'GraphQl',
		title: 'GraphQL',
	},
	{
		id: 3,
		icon: 'Prisma',
		title: 'Prisma',
	},
	{
		id: 4,
		icon: 'React',
		title: 'React',
	},
	{
		id: 5,
		icon: 'Redux',
		title: 'Redux',
	},
	{
		id: 6,
		icon: 'Typescript',
		title: 'Typescript',
	},
	{
		id: 7,
		icon: 'Tailwind',
		title: 'Tailwindcss v4',
	},
	{
		id: 8,
		icon: 'Biome',
		title: 'Biome',
	},
];

/**
 * Staggered fade-in delays as literal Tailwind classes. Inline `style`
 * attributes are blocked by our Content-Security-Policy.
 */
export const STAGGER_CLASSES = [
	'[animation-delay:0ms]',
	'[animation-delay:50ms]',
	'[animation-delay:100ms]',
	'[animation-delay:150ms]',
	'[animation-delay:200ms]',
	'[animation-delay:250ms]',
	'[animation-delay:300ms]',
	'[animation-delay:350ms]',
];
