import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/utils/seo';

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [{ userAgent: '*', allow: '/', disallow: ['/api', '/selection'] }],
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
