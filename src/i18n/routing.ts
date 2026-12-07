import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'nl'] as const;
export type LocaleType = (typeof locales)[number];

export const routing = defineRouting({
	locales: locales,
	defaultLocale: 'en',
	localePrefix: 'as-needed',
	// Privacy: this site sets no cookies, so do not remember the locale in one.
	localeCookie: false,
});

export const { Link, redirect, usePathname, useRouter } =
	createNavigation(routing);
