import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, defaultButtonClasses } from './Button';

describe('Button', () => {
	it('renders an accessible button with its children', () => {
		render(<Button>Save</Button>);
		expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
	});

	it('defaults to type="button" so it never submits a form by accident', () => {
		render(<Button>Save</Button>);
		expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
	});

	it('supports type="submit"', () => {
		render(<Button type="submit">Send</Button>);
		expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
	});

	it('applies variant classes only when variant and color are given', () => {
		const { rerender } = render(<Button>Plain</Button>);
		expect(screen.getByRole('button')).not.toHaveClass('bg-primary');

		rerender(
			<Button variant="contained" color="primary">
				Plain
			</Button>,
		);
		expect(screen.getByRole('button')).toHaveClass('bg-primary');

		rerender(
			<Button variant="outlined" color="primary">
				Plain
			</Button>,
		);
		expect(screen.getByRole('button')).toHaveClass('border-primary');
		expect(defaultButtonClasses.base.trim()).toBe('appearance-none');
	});

	it('merges a custom className', () => {
		render(<Button className="w-full">Wide</Button>);
		expect(screen.getByRole('button')).toHaveClass('w-full');
	});

	it('exposes an aria-label when the visible content has no text', () => {
		render(
			<Button aria-label="Toggle theme">
				<span aria-hidden="true">◐</span>
			</Button>,
		);
		expect(
			screen.getByRole('button', { name: 'Toggle theme' }),
		).toBeInTheDocument();
	});

	it('calls onClick when clicked', async () => {
		const onClick = vi.fn();
		render(<Button onClick={onClick}>Go</Button>);
		await userEvent.click(screen.getByRole('button'));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('can be disabled and then ignores clicks', async () => {
		const onClick = vi.fn();
		render(
			<Button disabled onClick={onClick}>
				Off
			</Button>,
		);
		const button = screen.getByRole('button');
		expect(button).toBeDisabled();
		await userEvent.click(button);
		expect(onClick).not.toHaveBeenCalled();
	});
});
