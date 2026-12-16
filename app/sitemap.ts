import type { MetadataRoute } from 'next';
import { allTables } from '@/lib/catalog';
import { SITE_URL } from '@/lib/utils/seo';

const PAGES = ['/', '/tables', '/ceramics', '/artists', '/contact'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	return [
		...PAGES.map((path) => ({
			url: `${SITE_URL}${path === '/' ? '' : path}`,
			lastModified,
			priority: path === '/' ? 1 : path === '/tables' ? 0.9 : 0.7,
		})),
		...allTables.map((t) => ({
			url: `${SITE_URL}/tables/${t.slug}`,
			lastModified,
			priority: 0.6,
		})),
	];
}
