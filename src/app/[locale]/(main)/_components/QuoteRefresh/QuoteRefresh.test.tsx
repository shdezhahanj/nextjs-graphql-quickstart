import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../../../../test/render';
import { QuoteRefresh } from './QuoteRefresh';

const execute = vi.fn();
let loading = false;

vi.mock('@apollo/client/react', () => ({
	useLazyQuery: () => [execute, { loading }],
}));

const initial = { id: '1', quote: 'First quote', author: 'Ada' };

describe('QuoteRefresh', () => {
	beforeEach(() => {
		vi.resetAllMocks();
		loading = false;
	});

	it('renders the server-provided quote as a blockquote with a cited author', () => {
		renderWithProviders(<QuoteRefresh initialQuote={initial} />);
		expect(screen.getByText(/First quote/).closest('blockquote')).toBeTruthy();
		expect(screen.getByText('Ada').tagName).toBe('CITE');
	});

	it('renders nothing but the button when there is no quote yet', () => {
		renderWithProviders(<QuoteRefresh initialQuote={null} />);
		expect(document.querySelector('blockquote')).toBeNull();
		expect(screen.getByRole('button', { name: 'New quote' })).toBeEnabled();
	});

	it('fetches and shows a new quote when the button is clicked', async () => {
		execute.mockResolvedValue({
			data: { sentence: { id: '2', quote: 'Second quote', author: 'Grace' } },
		});
		renderWithProviders(<QuoteRefresh initialQuote={initial} />);

		await userEvent.click(screen.getByRole('button', { name: 'New quote' }));

		await waitFor(() =>
			expect(screen.getByText(/Second quote/)).toBeInTheDocument(),
		);
		expect(screen.getByText('Grace')).toBeInTheDocument();
		expect(screen.queryByText(/First quote/)).not.toBeInTheDocument();
	});

	it('keeps the current quote when the request fails', async () => {
		execute.mockResolvedValue({ error: new Error('network') });
		renderWithProviders(<QuoteRefresh initialQuote={initial} />);

		await userEvent.click(screen.getByRole('button', { name: 'New quote' }));

		expect(screen.getByText(/First quote/)).toBeInTheDocument();
	});

	it('disables the button while loading', () => {
		loading = true;
		renderWithProviders(<QuoteRefresh initialQuote={initial} />);
		expect(screen.getByRole('button')).toBeDisabled();
	});

	it('uses the Dutch label for the nl locale', async () => {
		const nl = (await import('../../../../../../messages/nl.json')).default;
		renderWithProviders(<QuoteRefresh initialQuote={initial} />, {
			locale: 'nl',
			messages: nl,
		});
		expect(
			screen.getByRole('button', { name: nl.HomePage.newQuote }),
		).toBeInTheDocument();
	});
});
