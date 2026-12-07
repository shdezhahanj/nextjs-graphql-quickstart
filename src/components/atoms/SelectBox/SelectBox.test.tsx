import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SelectBox } from './SelectBox';

const options = [
	{ text: 'EN', value: 'en' },
	{ text: 'NL', value: 'nl' },
];

describe('SelectBox', () => {
	it('renders every option', () => {
		render(<SelectBox options={options} />);
		expect(screen.getByRole('combobox')).toBeInTheDocument();
		expect(screen.getAllByRole('option')).toHaveLength(2);
	});

	it('honours defaultValue', () => {
		render(<SelectBox options={options} defaultValue="nl" />);
		expect(screen.getByRole('combobox')).toHaveValue('nl');
	});

	it('calls onChange with the chosen value', async () => {
		const onChange = vi.fn();
		render(<SelectBox options={options} onChange={onChange} />);
		await userEvent.selectOptions(screen.getByRole('combobox'), 'nl');
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('combobox')).toHaveValue('nl');
	});

	it('can be disabled', () => {
		render(<SelectBox options={options} disabled />);
		expect(screen.getByRole('combobox')).toBeDisabled();
	});
});
