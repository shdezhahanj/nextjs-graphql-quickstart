import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';
import { Icons } from './Icons';

describe('Icon', () => {
	it('exposes an accessible img role with the label it is given', () => {
		render(<Icon name="GitHub" label="GitHub profile" />);
		expect(
			screen.getByRole('img', { name: 'GitHub profile' }),
		).toBeInTheDocument();
	});

	it('hides an icon without a label from assistive technology as decorative', () => {
		const { container } = render(<Icon name="GitHub" />);
		expect(container.querySelector('svg')).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});

	it('uses 1em as the default size', () => {
		render(<Icon name="Sun" label="Sun" />);
		const svg = screen.getByRole('img', { name: 'Sun' });
		expect(svg).toHaveAttribute('width', '1em');
		expect(svg).toHaveAttribute('height', '1em');
	});

	it('accepts a custom size and className', () => {
		render(
			<Icon name="Moon" label="Moon" size="3em" className="text-primary" />,
		);
		const svg = screen.getByRole('img', { name: 'Moon' });
		expect(svg).toHaveAttribute('width', '3em');
		expect(svg).toHaveClass('text-primary');
	});

	it.each(Object.keys(Icons) as (keyof typeof Icons)[])(
		'renders the %s icon',
		(name) => {
			render(<Icon name={name} label={name} />);
			expect(screen.getByRole('img', { name })).toBeInTheDocument();
		},
	);
});
