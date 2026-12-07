import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeatureCard } from './FeatureCard';

describe('FeatureCard', () => {
	it('renders its title as a level-3 heading', () => {
		render(
			<FeatureCard
				icon="Flask"
				title="Test-first"
				description="Every feature starts with a failing test."
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 3, name: 'Test-first' }),
		).toBeInTheDocument();
	});

	it('renders the description as text', () => {
		render(
			<FeatureCard
				icon="Flask"
				title="Test-first"
				description="Every feature starts with a failing test."
			/>,
		);
		expect(
			screen.getByText('Every feature starts with a failing test.'),
		).toBeInTheDocument();
	});

	it('hides the decorative icon from assistive technology', () => {
		render(
			<FeatureCard
				icon="Flask"
				title="Test-first"
				description="Every feature starts with a failing test."
			/>,
		);
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});
});
