import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IconBox from './IconBox';

describe('IconBox', () => {
	it('renders its title and hides the decorative icon from assistive technology', () => {
		const { container } = render(<IconBox icon="Prisma" title="Prisma ORM" />);
		expect(screen.getByText('Prisma ORM')).toBeInTheDocument();
		expect(container.querySelector('svg')).toHaveAttribute(
			'aria-hidden',
			'true',
		);
	});
});
