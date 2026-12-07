import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import nl from '../../../../../../messages/nl.json';
import { renderWithProviders } from '../../../../../../test/render';
import { PrivacyContent } from './PrivacyContent';

describe('PrivacyContent', () => {
	it('has exactly one h1 and labelled sections', () => {
		renderWithProviders(<PrivacyContent />);
		expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
		const regions = screen.getAllByRole('region');
		expect(regions.length).toBeGreaterThanOrEqual(4);
		for (const region of regions) {
			expect(within(region).getByRole('heading', { level: 2 })).toBeVisible();
		}
	});

	it('states that there are no cookies or trackers', () => {
		renderWithProviders(<PrivacyContent />);
		expect(
			screen.getByRole('heading', { name: /cookies and trackers/i }),
		).toBeInTheDocument();
		expect(screen.getByText(/does not set any cookies/i)).toBeInTheDocument();
	});

	it('explains that fonts are self-hosted (Geist)', () => {
		renderWithProviders(<PrivacyContent />);
		expect(screen.getByText(/Geist/)).toBeInTheDocument();
		expect(screen.getByText(/self-hosted/i)).toBeInTheDocument();
	});

	it('explains how to add consent-gated analytics later', () => {
		renderWithProviders(<PrivacyContent />);
		expect(
			screen.getByRole('heading', { name: /adding analytics/i }),
		).toBeInTheDocument();
		expect(screen.getByText(/consent/i, { selector: 'p' })).toBeInTheDocument();
	});

	it('is available in Dutch', () => {
		renderWithProviders(<PrivacyContent />, { locale: 'nl', messages: nl });
		expect(
			screen.getByRole('heading', { level: 1, name: nl.Privacy.title }),
		).toBeInTheDocument();
	});
});
