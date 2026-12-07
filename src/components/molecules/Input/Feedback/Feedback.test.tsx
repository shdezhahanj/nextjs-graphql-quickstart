import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Feedback } from './Feedback';

describe('Feedback', () => {
	it('renders the message', () => {
		render(<Feedback data="Required" isError={false} isDisabled={false} />);
		expect(screen.getByText('Required')).toHaveClass('text-tx-regular');
	});

	it('uses the danger colour for errors', () => {
		render(<Feedback data="Bad" isError isDisabled={false} />);
		expect(screen.getByText('Bad')).toHaveClass('text-danger');
	});

	it('dims the message when disabled, even for errors', () => {
		render(<Feedback data="Off" isError isDisabled />);
		const el = screen.getByText('Off');
		expect(el).toHaveClass('opacity-70');
		expect(el).not.toHaveClass('text-danger');
	});
});
