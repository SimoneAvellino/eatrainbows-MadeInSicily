import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TableDetailClient from '@/components/catalog/TableDetailClient';
import { getLang, translate } from '@/i18n/server';
import { allTables, getTable } from '@/lib/catalog';
import { buildPageMetadata } from '@/lib/utils/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
	return allTables.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const table = getTable(slug);
	if (!table) return {};
	const lang = await getLang();
	const collection = translate(lang, table.collectionTitleKey);
	return buildPageMetadata({
		lang,
		title: `${table.title} · ${collection} · Made in Sicily Taormina`,
		description: translate(lang, 'meta.table.description', { name: table.title, collection }),
		path: `/tables/${table.slug}`,
		imagePath: table.image.src,
	});
}

export default async function TablePage({ params }: Props) {
	const { slug } = await params;
	if (!getTable(slug)) notFound();
	return <TableDetailClient slug={slug} />;
}
