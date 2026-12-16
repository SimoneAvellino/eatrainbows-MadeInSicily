import type { Metadata } from 'next';

export const SITE_NAME = 'Made in Sicily · Taormina';
/**
 * Public address used for canonical URLs, link previews and the sitemap.
 * Order: explicit override, then the project's production domain as Vercel
 * reports it at build time (picks up a custom domain once one is added),
 * then the current Vercel address.
 */
export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL ??
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: 'https://eatrainbows-made-in-sicily.vercel.app')
).replace(/\/+$/, '');
export const OG_LOCALE: Record<'en' | 'it', string> = {
	en: 'en_US',
	it: 'it_IT',
};

function cleanPath(path: string) {
	return path.startsWith('/') ? path : `/${path}`;
}

export function absoluteUrl(path = '/') {
	return path.startsWith('http') ? path : `${SITE_URL}${cleanPath(path)}`;
}

/**
 * The language is chosen by cookie on the same URL, so every page has a single
 * canonical address.
 */
export function buildPageMetadata(options: {
	lang: 'en' | 'it';
	title: string;
	description: string;
	path: string;
	imagePath?: string;
}): Metadata {
	const { lang, title, description, path, imagePath = '/assets/images/hero_sicily.webp' } = options;
	return {
		title,
		description,
		alternates: { canonical: absoluteUrl(path) },
		openGraph: {
			title,
			description,
			url: absoluteUrl(path),
			siteName: SITE_NAME,
			images: [{ url: absoluteUrl(imagePath), alt: title }],
			locale: OG_LOCALE[lang],
			alternateLocale: [lang === 'en' ? OG_LOCALE.it : OG_LOCALE.en],
			type: 'website',
		},
		twitter: { card: 'summary_large_image', title, description },
	};
}
