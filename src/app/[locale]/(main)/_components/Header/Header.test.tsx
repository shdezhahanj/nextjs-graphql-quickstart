import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { site } from '@/config/site';
import { selectTheme } from '@/stores/reducers/themeSlice';
import { store } from '@/stores/store';
import nl from '../../../../../../messages/nl.json';
import { renderWithProviders } from '../../../../../../test/render';
import { Header } from './Header';

vi.mock('next/navigation', () => ({
	useParams: () => ({}),
}));

vi.mock('@/i18n/routing', () => ({
	usePathname: () => '/',
	useRouter: () => ({ replace: vi.fn() }),
}));

describe('Header', () => {
	it('is a banner landmark', () => {
		renderWithProviders(<Header />);
		expect(screen.getByRole('banner')).toBeInTheDocument();
	});

	it('shows the site name from the site config', () => {
		renderWithProviders(<Header />);
		expect(screen.getByText(site.name)).toBeInTheDocument();
	});

	it('offers a language selector', () => {
		renderWithProviders(<Header />);
		expect(screen.getByRole('combobox')).toBeInTheDocument();
	});

	it('names the theme toggle so screen readers can announce it', () => {
		renderWithProviders(<Header />);
		expect(
			screen.getByRole('button', { name: 'Toggle theme' }),
		).toBeInTheDocument();
	});

	it('localizes the theme toggle name', () => {
		renderWithProviders(<Header />, { locale: 'nl', messages: nl });
		expect(
			screen.getByRole('button', { name: nl.Header.toggleTheme }),
		).toBeInTheDocument();
	});

	it('switches the theme in the store when the toggle is pressed', async () => {
		renderWithProviders(<Header />);
		const before = selectTheme(store.getState());
		await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));
		expect(selectTheme(store.getState())).not.toBe(before);
	});
});
