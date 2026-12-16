'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import type { CatalogTable } from '@/lib/catalog';
import { SaveButton } from './SaveButton';

export function tableAlt(table: CatalogTable, lang: 'it' | 'en', collectionTitle: string) {
	const custom = lang === 'it' ? table.image.alt_it : table.image.alt_en;
	if (custom) return custom;
	return lang === 'it'
		? `Tavolo in pietra lavica «${table.title}», collezione ${collectionTitle}`
		: `«${table.title}» lava-stone table, ${collectionTitle} collection`;
}

/**
 * The piece floating on its lit plinth. Round tables turn slowly on hover.
 */
export function TableStage({
	table,
	sizes,
	priority = false,
	inset = '10%',
	className = '',
}: {
	table: CatalogTable;
	sizes: string;
	priority?: boolean;
	inset?: string;
	className?: string;
}) {
	const { t, lang } = useI18n();
	const round = table.shape === 'circle' || table.shape === 'ellipse';
	return (
		<div className={`stage aspect-square ${className}`}>
			<div
				className={`absolute transition-transform duration-[1600ms] ease-lux group-hover:scale-[1.045] ${
					round ? 'group-hover:rotate-[24deg]' : ''
				}`}
				style={{ inset }}
			>
				<Image
					src={table.image.src}
					alt={tableAlt(table, lang, t(table.collectionTitleKey))}
					fill
					sizes={sizes}
					priority={priority}
					className='table-shadow object-contain'
				/>
			</div>
		</div>
	);
}

export default function TableCard({
	table,
	showCollection = false,
	priority = false,
	sizes = '(max-width: 1024px) 50vw, 33vw',
}: {
	table: CatalogTable;
	showCollection?: boolean;
	priority?: boolean;
	sizes?: string;
}) {
	const { t } = useI18n();
	const meta = [
		showCollection ? t(table.collectionTitleKey) : null,
		table.dimension || t('common.bespoke'),
	]
		.filter(Boolean)
		.join(' · ');

	return (
		<article className='group relative'>
			<Link
				href={`/tables/${table.slug}`}
				className='block'
			>
				<TableStage
					table={table}
					sizes={sizes}
					priority={priority}
				/>
				<div className='mt-4 md:mt-5'>
					<h3 className='font-display text-[1.05rem] leading-snug transition-colors duration-500 group-hover:text-sunshine sm:text-[1.2rem] lg:text-[1.4rem]'>
						{table.title}
					</h3>
					<p className='mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-porcelain/45 sm:text-[11px]'>
						{meta}
					</p>
				</div>
			</Link>
			<SaveButton
				slug={table.slug}
				className='absolute right-2.5 top-2.5 sm:right-3.5 sm:top-3.5'
			/>
		</article>
	);
}
