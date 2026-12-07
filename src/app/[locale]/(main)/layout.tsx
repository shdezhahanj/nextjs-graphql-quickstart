import '@/styles/globals.css';
import { Footer, Header } from './_components';

interface LayoutProps {
	children: React.ReactNode;
}

export default async function MainLayout({ children }: LayoutProps) {
	return (
		<>
			<Header />
			<main id="main-content">{children}</main>
			<Footer />
		</>
	);
}
