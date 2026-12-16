import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import { SelectionProvider } from '@/components/selection/SelectionProvider';
import SelectionTray from '@/components/selection/SelectionTray';
import { I18nProvider } from '@/i18n/I18nProvider';
import { getLang, translate } from '@/i18n/server';
import { fontDisplay, fontSans } from '@/app/fonts';
import { CONTACT } from '@/lib/contact';
import { SITE_NAME, SITE_URL } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return {
		metadataBase: new URL(SITE_URL),
		title: translate(lang, 'meta.home.title'),
		description: translate(lang, 'meta.home.description'),
		applicationName: SITE_NAME,
		icons: {
			icon: [
				{ url: '/favicon.ico', sizes: 'any' },
				{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
				{ url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
			],
			apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
		},
		manifest: '/manifest.webmanifest',
	};
}

export const viewport: Viewport = {
	themeColor: '#070a14',
	colorScheme: 'dark',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const lang = await getLang();
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Store',
		name: SITE_NAME,
		description: translate(lang, 'meta.home.description'),
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Via Calapitrulli, 5',
			addressLocality: 'Taormina',
			addressRegion: 'ME',
			postalCode: '98039',
			addressCountry: 'IT',
		},
		url: SITE_URL,
		telephone: CONTACT.phones[0].display,
		openingHours: 'Mo-Su 09:30-23:00',
		image: [`${SITE_URL}/assets/images/hero_sicily.webp`],
		sameAs: [CONTACT.social.instagram, CONTACT.social.facebook],
	};

	return (
		<html
			lang={lang}
			className={`${fontDisplay.variable} ${fontSans.variable}`}
		>
			<body className='min-h-screen'>
				<I18nProvider initialLang={lang}>
					<SelectionProvider>
						<SmoothScroll />
						<Header />
						<main>{children}</main>
						<Footer />
						<SelectionTray />
					</SelectionProvider>
				</I18nProvider>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</body>
		</html>
	);
}
