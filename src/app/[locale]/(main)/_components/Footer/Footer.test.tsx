import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import nl from '../../../../../../messages/nl.json';
import { renderWithProviders } from '../../../../../../test/render';
import { Footer } from './Footer';

describe('Footer', () => {
	it('is a contentinfo landmark', () => {
		renderWithProviders(<Footer />);
		expect(screen.getByRole('contentinfo')).toBeInTheDocument();
	});

	it('links to the privacy page', () => {
		renderWithProviders(<Footer />);
		expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute(
			'href',
			'/privacy',
		);
	});

	it('localizes the privacy link', () => {
		renderWithProviders(<Footer />, { locale: 'nl', messages: nl });
		expect(
			screen.getByRole('link', { name: nl.Footer.privacy }),
		).toHaveAttribute('href', '/nl/privacy');
	});

	it('keeps the social links with accessible names', () => {
		renderWithProviders(<Footer />);
		for (const name of ['Personal website', 'GitHub', 'LinkedIn']) {
			expect(screen.getByRole('link', { name })).toBeInTheDocument();
		}
	});
});
