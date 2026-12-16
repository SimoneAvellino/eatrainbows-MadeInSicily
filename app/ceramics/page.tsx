import type { Metadata } from 'next';
import CeramicsClient from '@/components/pages/CeramicsClient';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return buildPageMetadata({
		lang,
		title: translate(lang, 'meta.ceramics.title'),
		description: translate(lang, 'meta.ceramics.description'),
		path: '/ceramics',
		imagePath: '/assets/images/ceramics/2.jpg',
	});
}

export default function CeramicsPage() {
	return <CeramicsClient />;
}
