import type { Metadata } from 'next';
import ArtistsClient from '@/components/pages/ArtistsClient';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return buildPageMetadata({
		lang,
		title: translate(lang, 'meta.artists.title'),
		description: translate(lang, 'meta.artists.description'),
		path: '/artists',
		imagePath: '/assets/images/artists/painting.jpg',
	});
}

export default function ArtistsPage() {
	return <ArtistsClient />;
}
