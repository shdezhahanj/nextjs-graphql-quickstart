import { type RenderOptions, render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement, ReactNode } from 'react';
import { Provider } from 'react-redux';
import en from '../messages/en.json';
import { store } from '../src/stores/store';

interface IOptions extends Omit<RenderOptions, 'wrapper'> {
	locale?: string;
	messages?: Record<string, unknown>;
}

interface IWrapperProps {
	children: ReactNode;
	locale: string;
	messages: Record<string, unknown>;
}

const Providers = ({ children, locale, messages }: IWrapperProps) => (
	<Provider store={store}>
		<NextIntlClientProvider locale={locale} messages={messages}>
			{children}
		</NextIntlClientProvider>
	</Provider>
);

/** Render with NextIntl (en by default) and the Redux store. */
export function renderWithProviders(
	ui: ReactElement,
	{ locale = 'en', messages = en, ...options }: IOptions = {},
) {
	return render(
		<Providers locale={locale} messages={messages}>
			{ui}
		</Providers>,
		options,
	);
}
