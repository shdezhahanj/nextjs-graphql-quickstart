import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { site } from '@/config/site';
import nl from '../../../../../../messages/nl.json';
import { renderWithProviders } from '../../../../../../test/render';
import { Footer } from './Footer';

describe('Footer', () => {
	it('is a contentinfo landmark', () => {
		renderWithProviders(<Footer />);
		expect(screen.getByRole('contentinfo')).toBeInTheDocument();
	});

	it('credits the author named in the site config', () => {
		renderWithProviders(<Footer />);
		expect(
			screen.getByText(`By ${site.author.name}`, { exact: false }),
		).toBeInTheDocument();
	});

	it('links the author name to the author website from the site config', () => {
		renderWithProviders(<Footer />);
		expect(
			screen.getByRole('link', { name: 'Personal website' }),
		).toHaveAttribute('href', site.author.url);
	});

	it('links to the privacy page', () => {
		renderWithProviders(<Footer />);
		expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute(
			'href',
			'/privacy',
		);
	});

	it('links to llms.txt for AI tools', () => {
		renderWithProviders(<Footer />);
		expect(screen.getByRole('link', { name: /llms\.txt/ })).toHaveAttribute(
			'href',
			'/llms.txt',
		);
	});

	it('localizes the privacy link', () => {
		renderWithProviders(<Footer />, { locale: 'nl', messages: nl });
		expect(
			screen.getByRole('link', { name: nl.Footer.privacy }),
		).toHaveAttribute('href', '/nl/privacy');
	});

	it('localizes the accessible names of the social links', () => {
		renderWithProviders(<Footer />, { locale: 'nl', messages: nl });
		expect(
			screen.getByRole('link', { name: nl.Footer.websiteLabel }),
		).toBeInTheDocument();
		expect(
			screen.getByRole('link', { name: nl.Footer.githubLabel }),
		).toBeInTheDocument();
		expect(
			screen.getByRole('link', { name: nl.Footer.linkedinLabel }),
		).toBeInTheDocument();
	});

	it('keeps the social links with accessible names', () => {
		renderWithProviders(<Footer />);
		for (const name of ['Personal website', 'GitHub', 'LinkedIn']) {
			expect(screen.getByRole('link', { name })).toBeInTheDocument();
		}
	});
});
