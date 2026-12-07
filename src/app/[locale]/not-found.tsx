import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { NotFoundView } from './_components/NotFoundView';

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale();
	const t = await getTranslations({ locale, namespace: 'Metadata' });
	return {
		title: t('notFoundTitle'),
		robots: { index: false, follow: false },
	};
}

export default function NotFound() {
	return <NotFoundView />;
}
