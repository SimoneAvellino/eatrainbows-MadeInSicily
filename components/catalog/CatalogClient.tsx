'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { allTables, collections, SHAPES } from '@/lib/catalog';
import type { Shape } from '@/lib/data/tables/types';
import { ShapeIcon } from '@/components/ui/Icon';
import PageIntro from '@/components/ui/PageIntro';
import { EASE, Reveal } from '@/components/ui/Reveal';
import { scrollToY } from '@/components/layout/SmoothScroll';
import TableCard from './TableCard';

type ShapeFilter = 'all' | Shape;

function syncUrl(collection: string, shape: ShapeFilter) {
	const params = new URLSearchParams();
	if (collection !== 'all') params.set('collection', collection);
	if (shape !== 'all') params.set('shape', shape);
	const qs = params.toString();
	window.history.replaceState(null, '', qs ? `/tables?${qs}` : '/tables');
}

export default function CatalogClient({
	initialCollection = 'all',
	initialShape = 'all',
}: {
	initialCollection?: string;
	initialShape?: string;
}) {
	const { t } = useI18n();
	const [collection, setCollection] = useState(
		collections.some((c) => c.slug === initialCollection) ? initialCollection : 'all'
	);
	const [shape, setShape] = useState<ShapeFilter>(
		(SHAPES as string[]).includes(initialShape) ? (initialShape as Shape) : 'all'
	);

	const choose = (c: string, s: ShapeFilter) => {
		setCollection(c);
		setShape(s);
		syncUrl(c, s);
		// Bring the results back into view when filtering from further down the page
		const anchor = document.getElementById('catalog-results');
		if (anchor && anchor.getBoundingClientRect().top < 0) {
			scrollToY(window.scrollY + anchor.getBoundingClientRect().top - 140);
		}
	};

	const visible = useMemo(
		() =>
			collections
				.filter((c) => collection === 'all' || c.slug === collection)
				.map((c) => ({
					...c,
					tables: shape === 'all' ? c.tables : c.tables.filter((tb) => tb.shapes.includes(shape)),
				}))
				.filter((c) => c.tables.length > 0),
		[collection, shape]
	);
	const resultCount = visible.reduce((n, c) => n + c.tables.length, 0);

	const tab = (active: boolean) =>
		`relative shrink-0 whitespace-nowrap py-5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
			active ? 'text-porcelain' : 'text-porcelain/45 hover:text-porcelain/80'
		}`;

	return (
		<>
			<PageIntro
				eyebrow={t('catalog.eyebrow')}
				title={t('catalog.title')}
				intro={t('catalog.intro')}
				aside={
					<dl className='mt-8 flex gap-10 border-t border-porcelain/10 pt-6'>
						<div>
							<dt className='eyebrow'>{t('common.works')}</dt>
							<dd className='mt-2 font-display text-4xl'>{allTables.length}</dd>
						</div>
						<div>
							<dt className='eyebrow'>{t('catalog.collections')}</dt>
							<dd className='mt-2 font-display text-4xl'>{collections.length}</dd>
						</div>
					</dl>
				}
			/>

			{/* Filters: sticky just below the header */}
			<div className='sticky top-[var(--header-offset)] z-30 border-y border-porcelain/[0.07] bg-ink-900/85 backdrop-blur-xl transition-[top] duration-700 ease-lux'>
				<div className='container-x flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-8'>
					<div
						role='tablist'
						aria-label={t('catalog.filter.collection')}
						className='no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:gap-9 lg:px-0'
					>
						{[{ slug: 'all', titleKey: 'catalog.filter.all' }, ...collections].map((c) => {
							const active = collection === c.slug;
							return (
								<button
									key={c.slug}
									type='button'
									role='tab'
									aria-selected={active}
									onClick={() => choose(c.slug, shape)}
									className={tab(active)}
								>
									{t(c.titleKey)}
									{active && (
										<motion.span
											layoutId='catalog-tab'
											className='absolute inset-x-0 bottom-0 h-px bg-sunshine'
											transition={{ duration: 0.6, ease: EASE }}
										/>
									)}
								</button>
							);
						})}
					</div>

					<div className='flex items-center justify-between gap-6 border-t border-porcelain/[0.07] py-3 lg:border-t-0 lg:py-0'>
						<span className='eyebrow hidden xl:inline'>{t('catalog.filter.shape')}</span>
						<div
							role='group'
							aria-label={t('catalog.filter.shape')}
							className='flex items-center gap-1'
						>
							{SHAPES.map((s) => {
								const active = shape === s;
								return (
									<button
										key={s}
										type='button'
										aria-pressed={active}
										title={t(`shape.${s}`)}
										aria-label={t(`shape.${s}`)}
										onClick={() => choose(collection, active ? 'all' : s)}
										className={`grid h-10 w-10 place-items-center transition-colors duration-300 ${
											active ? 'text-sunshine' : 'text-porcelain/45 hover:text-porcelain'
										}`}
									>
										<ShapeIcon shape={s} />
									</button>
								);
							})}
						</div>
						<span className='text-[11px] tabular-nums uppercase tracking-[0.2em] text-porcelain/45 lg:hidden'>
							{resultCount} {t('common.works')}
						</span>
					</div>
				</div>
			</div>

			<div
				id='catalog-results'
				className='container-x pb-32 pt-16 md:pb-40 md:pt-24'
			>
				<AnimatePresence mode='wait'>
					<motion.div
						key={`${collection}-${shape}`}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.45 }}
						className='space-y-28 md:space-y-40'
					>
						{visible.length === 0 && (
							<div className='py-24 text-center'>
								<p className='font-display text-3xl'>{t('catalog.empty')}</p>
								<button
									type='button'
									onClick={() => choose('all', 'all')}
									className='btn-ghost mt-10'
								>
									{t('catalog.reset')}
								</button>
							</div>
						)}

						{visible.map((c) => {
							const number = collections.findIndex((x) => x.slug === c.slug) + 1;
							return (
								<section
									key={c.slug}
									aria-labelledby={`collection-${c.slug}`}
								>
									<header className='mb-12 grid gap-8 border-t border-porcelain/10 pt-8 md:mb-16 lg:grid-cols-12 lg:gap-12'>
										<div className='lg:col-span-6'>
											<p className='text-[11px] tabular-nums tracking-[0.24em] text-sunshine/80'>
												{String(number).padStart(2, '0')} / {String(collections.length).padStart(2, '0')}
											</p>
											<h2
												id={`collection-${c.slug}`}
												className='mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] italic leading-none'
											>
												{t(c.titleKey)}
											</h2>
										</div>
										<div className='lg:col-span-5 lg:col-start-8 lg:pt-10'>
											<p className='text-porcelain/65'>{t(c.descKey)}</p>
											{c.quote && (
												<p className='mt-5 border-l border-sunshine/50 pl-5 font-display text-lg italic leading-snug text-porcelain/80'>
													{c.quote}
												</p>
											)}
											<p className='mt-6 text-[11px] uppercase tracking-[0.2em] text-porcelain/40'>
												{c.tables.length} {c.tables.length === 1 ? t('common.work') : t('common.works')}
											</p>
										</div>
									</header>

									<div className='grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 md:gap-y-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20'>
										{c.tables.map((table, i) => (
											<Reveal
												key={table.slug}
												delay={(i % 3) * 0.08}
												amount={0.15}
											>
												<TableCard
													table={table}
													priority={number === 1 && i < 3}
												/>
											</Reveal>
										))}
									</div>
								</section>
							);
						})}
					</motion.div>
				</AnimatePresence>
			</div>
		</>
	);
}
