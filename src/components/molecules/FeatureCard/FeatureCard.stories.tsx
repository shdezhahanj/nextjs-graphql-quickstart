import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FeatureCard } from './FeatureCard';

const meta: Meta<typeof FeatureCard> = {
	title: 'Molecules/FeatureCard',
	component: FeatureCard,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
};

export default meta;
type Story = StoryObj<typeof FeatureCard>;

export const Default: Story = {
	args: {
		icon: 'Flask',
		title: 'Test-first',
		description:
			'Every feature starts with a failing test, so behaviour is proven before it ships.',
	},
};

export const SearchEngines: Story = {
	args: {
		icon: 'Search',
		title: 'SEO and AI search',
		description:
			'Server-rendered content, canonical metadata, JSON-LD and llms.txt.',
	},
};
