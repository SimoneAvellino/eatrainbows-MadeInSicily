import type { CatalogTable } from '@/lib/catalog';
import type { FormatDimension, Shape, TableFormat } from '@/lib/data/tables/types';

/**
 * The shape and size a visitor picks for a table. `w` is the diameter for a
 * round top, the side for a square one; `w × l` for rectangles and ovals.
 */
export type TableConfig = { shape: Shape; w: number; l: number };

export type SizeBounds = { w: [number, number]; l: [number, number]; thickness: number };

/** Slider step, in centimetres. */
export const SIZE_STEP = 10;

export const isTwoAxis = (shape: Shape) => shape === 'rectangle' || shape === 'ellipse';

function numbers(value: FormatDimension | string): number[] {
	return (String(value).match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => Math.round(parseFloat(n.replace(',', '.'))));
}

const clamp = (n: number, [min, max]: [number, number]) => Math.min(max, Math.max(min, n));

export function formatFor(table: CatalogTable, shape: Shape): TableFormat | undefined {
	return table.formats.find((f) => f.shape === shape);
}

/**
 * Size limits of a format. "60x120 → 120x60" is read axis by axis, so both
 * the width and the length range from 60 to 120.
 */
export function boundsOf(format: TableFormat): SizeBounds {
	const [fa = 0, fb = fa] = numbers(format.dimension.from);
	const [ta = fa, tb = ta] = numbers(format.dimension.to);
	const w: [number, number] = [Math.min(fa, ta), Math.max(fa, ta)];
	const l: [number, number] = isTwoAxis(format.shape) ? [Math.min(fb, tb), Math.max(fb, tb)] : w;
	return { w, l, thickness: format.thickness };
}

/** Size of the piece in the photo, as [short side, long side]. */
function photoSize(table: CatalogTable): [number, number] | null {
	const [a, b = a] = numbers(table.dimension);
	if (a === undefined) return null;
	return [Math.min(a, b), Math.max(a, b)];
}

/** Keep a size inside the format limits; ovals and rectangles stay at least as long as wide. */
function fit(shape: Shape, w: number, l: number, bounds: SizeBounds): TableConfig {
	if (!isTwoAxis(shape)) {
		const side = clamp(w, bounds.w);
		return { shape, w: side, l: side };
	}
	const width = clamp(w, bounds.w);
	return { shape, w: width, l: clamp(Math.max(l, width), bounds.l) };
}

/** A sensible starting point for a shape: the photographed size when it fits, else the smallest. */
export function configForShape(table: CatalogTable, shape: Shape): TableConfig | null {
	const format = formatFor(table, shape);
	if (!format) return null;
	const bounds = boundsOf(format);
	const photo = photoSize(table);
	if (photo && shape === table.shape) {
		const [w, l] = photo;
		const fitsW = w >= bounds.w[0] && w <= bounds.w[1];
		const fitsL = !isTwoAxis(shape) || (l >= bounds.l[0] && l <= bounds.l[1]);
		if (fitsW && fitsL) return fit(shape, w, isTwoAxis(shape) ? l : w, bounds);
	}
	const [fa = bounds.w[0], fb = fa] = numbers(format.dimension.from);
	return fit(shape, Math.min(fa, fb), Math.max(fa, fb), bounds);
}

/** Default configuration: the photographed shape if it can be made, otherwise the first format. */
export function defaultConfig(table: CatalogTable): TableConfig | null {
	const shape = table.shapes.includes(table.shape) ? table.shape : table.shapes[0];
	return shape ? configForShape(table, shape) : null;
}

/** Validate a stored configuration against the table's current formats. */
export function normalizeConfig(table: CatalogTable, raw: unknown): TableConfig | null {
	if (!raw || typeof raw !== 'object') return null;
	const { shape, w, l } = raw as Partial<TableConfig>;
	if (typeof shape !== 'string' || typeof w !== 'number' || !Number.isFinite(w)) return null;
	const format = formatFor(table, shape as Shape);
	if (!format) return null;
	return fit(shape as Shape, w, typeof l === 'number' && Number.isFinite(l) ? l : w, boundsOf(format));
}

/** Change one side, keeping the other consistent. */
export function withSize(table: CatalogTable, config: TableConfig, axis: 'w' | 'l', value: number): TableConfig {
	const format = formatFor(table, config.shape);
	if (!format) return config;
	const bounds = boundsOf(format);
	if (!isTwoAxis(config.shape)) return fit(config.shape, value, value, bounds);
	if (axis === 'w') return fit(config.shape, value, Math.max(config.l, value), bounds);
	const length = clamp(value, bounds.l);
	return fit(config.shape, Math.min(config.w, length), length, bounds);
}

export function sizeLabel(config: Pick<TableConfig, 'shape' | 'w' | 'l'>) {
	if (config.shape === 'circle') return `Ø ${config.w} cm`;
	if (config.shape === 'square') return `${config.w} × ${config.w} cm`;
	return `${config.w} × ${config.l} cm`;
}

export function isAsPictured(table: CatalogTable, config: TableConfig | null) {
	if (!config) return true;
	const photo = photoSize(table);
	if (!photo || config.shape !== table.shape) return false;
	return isTwoAxis(config.shape) ? config.w === photo[0] && config.l === photo[1] : config.w === photo[0];
}

/** The pictured piece keeps its own thickness; other sizes use the format's. */
export function thicknessOf(table: CatalogTable, config: TableConfig | null) {
	if (isAsPictured(table, config) && table.thickness) return table.thickness;
	const format = config ? formatFor(table, config.shape) : undefined;
	return format ? `${format.thickness} cm` : table.thickness;
}

type T = (key: string) => string;

/** One-line summary, e.g. "Rotondo · Ø 100 cm". */
export function configSummary(table: CatalogTable, config: TableConfig | null, t: T) {
	if (!config) return `${t(`shape.${table.shape}`)} · ${table.dimension || t('common.onRequest')}`;
	return `${t(`shape.${config.shape}`)} · ${sizeLabel(config)}`;
}

function detailLines(table: CatalogTable, config: TableConfig | null, t: T) {
	const known = config !== null || Boolean(table.dimension);
	const pictured = known && isAsPictured(table, config) ? ` (${t('wa.asPictured')})` : '';
	const shape = t(`shape.${config?.shape ?? table.shape}`);
	const size = config ? sizeLabel(config) : table.dimension || t('common.onRequest');
	const thickness = thicknessOf(table, config);
	return { shape, size: `${size}${pictured}`, thickness };
}

/** WhatsApp message for a single table, with the chosen shape and size. */
export function tableMessage(table: CatalogTable, config: TableConfig | null, t: T, origin: string) {
	const d = detailLines(table, config, t);
	return [
		t('wa.tableIntro'),
		'',
		`*${table.title}*`,
		`${t('wa.collection')}: ${t(table.collectionTitleKey)}`,
		`${t('wa.shape')}: ${d.shape}`,
		`${t('wa.size')}: ${d.size}`,
		...(d.thickness ? [`${t('wa.thickness')}: ${d.thickness}`] : []),
		'',
		`${origin}/tables/${table.slug}`,
		'',
		t('wa.thanks'),
	].join('\n');
}

/** Numbered list of several tables, each with its chosen shape and size. */
export function tablesList(entries: { table: CatalogTable; config: TableConfig | null }[], t: T, origin: string) {
	return entries.flatMap(({ table, config }, i) => {
		const d = detailLines(table, config, t);
		return [
			`${i + 1}. *${table.title}* — ${t(table.collectionTitleKey)}`,
			`   ${d.shape} · ${d.size}${d.thickness ? ` · ${t('wa.thickness').toLowerCase()} ${d.thickness}` : ''}`,
			`   ${origin}/tables/${table.slug}`,
			...(i < entries.length - 1 ? [''] : []),
		];
	});
}
