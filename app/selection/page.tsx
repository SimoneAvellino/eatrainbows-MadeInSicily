import type { Metadata } from 'next';
import SelectionClient from '@/components/selection/SelectionClient';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return {
		...buildPageMetadata({
			lang,
			title: translate(lang, 'meta.selection.title'),
			description: translate(lang, 'meta.selection.description'),
			path: '/selection',
		}),
		// Personal, device-specific page: keep it out of search results
		robots: { index: false, follow: true },
	};
}

export default function SelectionPage() {
	return <SelectionClient />;
}
