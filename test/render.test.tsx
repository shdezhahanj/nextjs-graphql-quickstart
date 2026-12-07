import { screen } from '@testing-library/react';
import { useTranslations } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { useAppSelector } from '@/stores/reduxHooks';
import { renderWithProviders } from './render';

const Probe = () => {
	const t = useTranslations('NotFound');
	const theme = useAppSelector((s) => s.themeStore.theme);
	return (
		<p>
			{t('goHome')}|{theme === '' ? 'no-theme' : theme}
		</p>
	);
};

describe('renderWithProviders', () => {
	it('provides translations and the redux store', () => {
		renderWithProviders(<Probe />);
		expect(screen.getByText('Go Home|no-theme')).toBeInTheDocument();
	});
});
