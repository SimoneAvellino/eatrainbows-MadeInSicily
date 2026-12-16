import type { Metadata } from 'next';
import CatalogClient from '@/components/catalog/CatalogClient';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return buildPageMetadata({
		lang,
		title: translate(lang, 'meta.tables.title'),
		description: translate(lang, 'meta.tables.description'),
		path: '/tables',
		imagePath: '/assets/images/tables/4.jpeg',
	});
}

export default async function TablesPage({
	searchParams,
}: {
	searchParams: Promise<{ collection?: string; shape?: string }>;
}) {
	const { collection, shape } = await searchParams;
	return (
		<CatalogClient
			initialCollection={collection}
			initialShape={shape}
		/>
	);
}
