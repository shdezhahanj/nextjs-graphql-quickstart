import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
	it('associates the label with the input', () => {
		render(<Input id="email" label="Email" />);
		expect(screen.getByLabelText('Email')).toBeInTheDocument();
	});

	it('marks required fields with an asterisk', () => {
		render(<Input id="email" label="Email" required />);
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	it('defaults to a text input with an "Enter" placeholder', () => {
		render(<Input />);
		const input = screen.getByRole('textbox');
		expect(input).toHaveAttribute('type', 'text');
		expect(input).toHaveAttribute('placeholder', 'Enter');
	});

	it('reports typed values through onChange', async () => {
		const onChange = vi.fn();
		render(<Input onChange={onChange} />);
		await userEvent.type(screen.getByRole('textbox'), 'abc');
		expect(onChange).toHaveBeenCalledTimes(3);
	});

	it('can be disabled', () => {
		render(<Input disabled />);
		expect(screen.getByRole('textbox')).toBeDisabled();
	});

	it('shows feedback and styles errors', () => {
		render(<Input feedback="Invalid" status="error" />);
		expect(screen.getByText('Invalid')).toHaveClass('text-danger');
		expect(screen.getByRole('textbox')).toHaveClass('border-danger');
	});

	it('does not render feedback when none is given', () => {
		render(<Input />);
		expect(screen.queryByText('Invalid')).not.toBeInTheDocument();
	});

	it('renders clickable icon buttons', async () => {
		const click = vi.fn();
		render(
			<Input leftIcon={{ name: 'Sun' }} rightIcon={{ name: 'Moon', click }} />,
		);
		await userEvent.click(screen.getByRole('img', { name: 'Moon' }));
		expect(click).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('img', { name: 'Sun' })).toBeInTheDocument();
	});

	it('forwards a ref to the input element', () => {
		const ref = { current: null as HTMLInputElement | null };
		render(<Input ref={ref} />);
		expect(ref.current).toBeInstanceOf(HTMLInputElement);
	});
});
