import type { Metadata } from 'next';
import ContactClient from '@/components/contact/ContactClient';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return buildPageMetadata({
		lang,
		title: translate(lang, 'meta.contact.title'),
		description: translate(lang, 'meta.contact.description'),
		path: '/contact',
	});
}

export default async function ContactPage({
	searchParams,
}: {
	searchParams: Promise<{ table?: string }>;
}) {
	const { table } = await searchParams;
	return <ContactClient initialTable={table} />;
}
