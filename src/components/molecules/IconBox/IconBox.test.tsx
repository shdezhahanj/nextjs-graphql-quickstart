import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IconBox from './IconBox';

describe('IconBox', () => {
	it('renders the icon and its title', () => {
		render(<IconBox icon="Prisma" title="Prisma ORM" />);
		expect(screen.getByRole('img', { name: 'Prisma' })).toBeInTheDocument();
		expect(screen.getByText('Prisma ORM')).toBeInTheDocument();
	});
});
