import { tableSections } from '@/lib/data/tables/index';
import type { Shape, TableItem, TablesSection } from '@/lib/data/tables/types';

export type CatalogTable = TableItem & {
	/** Stable, URL-friendly identifier (also used for the saved selection). */
	slug: string;
	collectionSlug: string;
	collectionTitleKey: string;
	/** Position inside its collection (0-based). */
	position: number;
	/** Shape of the piece shown in the photo. */
	shape: Shape;
	/** Shapes in which the design can be made. */
	shapes: Shape[];
};

export type Collection = TablesSection & { tables: CatalogTable[] };

export const SHAPES: Shape[] = ['circle', 'ellipse', 'square', 'rectangle'];

export function slugify(input: string) {
	return input
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

function deriveShape(item: TableItem): Shape {
	if (item.shape) return item.shape;
	const d = item.dimension.trim();
	if (d.includes('Ø')) return 'circle';
	const m = d.match(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)/i);
	if (m) return m[1] === m[2] ? 'square' : 'rectangle';
	return item.formats[0]?.shape ?? 'circle';
}

function build() {
	const used = new Set<string>();
	const collections: Collection[] = tableSections.map((section) => {
		const tables = section.items.map((item, position) => {
			const base = slugify(item.title) || `${section.slug}-${position + 1}`;
			let slug = base;
			for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
			used.add(slug);
			const shapes = SHAPES.filter((s) => item.formats.some((f) => f.shape === s));
			return {
				...item,
				slug,
				collectionSlug: section.slug,
				collectionTitleKey: section.titleKey,
				position,
				shape: deriveShape(item),
				shapes,
			} satisfies CatalogTable;
		});
		return { ...section, tables };
	});
	return { collections, tables: collections.flatMap((c) => c.tables) };
}

const built = build();

export const collections = built.collections;
export const allTables = built.tables;

const bySlug = new Map(allTables.map((t) => [t.slug, t]));

export function getTable(slug: string) {
	return bySlug.get(slug);
}

export function getCollection(slug: string) {
	return collections.find((c) => c.slug === slug);
}

/** Pieces highlighted on the home page, in display order. */
const FEATURED = [
	'sole-nostrum',
	'gold-feathers',
	'blu-profondo',
	'a-rota-ca-ficurinnia',
	'limoni-in-barocco',
	'bacchus',
	'gold-leaf',
	'ciuri-ciuri',
	'eclissi-di-smalti',
	'novita-i',
];

export const featuredTables = FEATURED.map((s) => bySlug.get(s)).filter(
	(t): t is CatalogTable => Boolean(t)
);

/** The piece that spins in the home page "process" section. */
export const turntableTable = bySlug.get('a-rota-ca-lumia') ?? allTables[0];

/** Format a dimension value such as 60 or "60x120" for display. */
export function formatSize(value: number | string) {
	return String(value).replace(/\s*x\s*/gi, '×');
}
