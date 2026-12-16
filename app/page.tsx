import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Manifesto from '@/components/home/Manifesto';
import Turntable from '@/components/home/Turntable';
import Collections from '@/components/home/Collections';
import Featured from '@/components/home/Featured';
import Bespoke from '@/components/home/Bespoke';
import Atelier from '@/components/home/Atelier';
import { getLang, translate } from '@/i18n/server';
import { buildPageMetadata } from '@/lib/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
	const lang = await getLang();
	return buildPageMetadata({
		lang,
		title: translate(lang, 'meta.home.title'),
		description: translate(lang, 'meta.home.description'),
		path: '/',
	});
}

export default function HomePage() {
	return (
		<>
			<Hero />
			<Manifesto />
			<Turntable />
			<Collections />
			<Featured />
			<Bespoke />
			<Atelier />
		</>
	);
}
