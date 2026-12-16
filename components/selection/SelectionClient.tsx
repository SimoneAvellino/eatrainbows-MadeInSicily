'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { formatSize, SHAPES, type CatalogTable } from '@/lib/catalog';
import { whatsappHref } from '@/lib/contact';
import { configSummary, isAsPictured, tablesList } from '@/lib/tableConfig';
import { Icon, ShapeIcon } from '@/components/ui/Icon';
import PageIntro from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { tableAlt } from '@/components/catalog/TableCard';
import { useSelection } from './SelectionProvider';
import { resolveConfig, useStoredConfigs } from './useTableConfigs';

type Row = {
	key: string;
	label: string;
	value: (tb: CatalogTable) => string;
	render?: (tb: CatalogTable) => React.ReactNode;
};

export default function SelectionClient() {
	const { t, tf, lang } = useI18n();
	const { tables, ready, remove, clear } = useSelection();
	const [onlyDiff, setOnlyDiff] = useState(false);
	const stored = useStoredConfigs();

	const rows = useMemo<Row[]>(() => {
		const orRequest = (v: string) => v || t('common.onRequest');
		return [
			{
				key: 'choice',
				label: t('table.yourChoice'),
				value: (tb) => configSummary(tb, resolveConfig(tb, stored), t),
				render: (tb) => {
					const config = resolveConfig(tb, stored);
					return (
						<span className='block'>
							<span className='block text-porcelain'>{configSummary(tb, config, t)}</span>
							<span className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em]'>
								{isAsPictured(tb, config) && <span className='text-sunshine/80'>{t('table.asPictured')}</span>}
								{tb.shapes.length > 0 && (
									<Link
										href={`/tables/${tb.slug}`}
										className='link-line text-porcelain/50 hover:text-porcelain'
									>
										{t('table.change')}
									</Link>
								)}
							</span>
						</span>
					);
				},
			},
			{ key: 'collection', label: t('table.collection'), value: (tb) => t(tb.collectionTitleKey) },
			{ key: 'dimension', label: t('table.photoSize'), value: (tb) => orRequest(tb.dimension) },
			{ key: 'weight', label: t('table.weight'), value: (tb) => orRequest(tb.weight) },
			{ key: 'thickness', label: t('table.thickness'), value: (tb) => orRequest(tb.thickness) },
			{
				key: 'technique',
				label: t('table.technique'),
				value: (tb) => orRequest(tb.paintingTechniqueKey ? t(tb.paintingTechniqueKey) : ''),
			},
			{
				key: 'shapes',
				label: t('selection.shapes'),
				value: (tb) => tb.shapes.join(','),
				render: (tb) =>
					tb.shapes.length ? (
						<span className='flex gap-2'>
							{SHAPES.map((s) => (
								<span
									key={s}
									title={t(`shape.${s}`)}
									className={tb.shapes.includes(s) ? 'text-sunshine' : 'text-porcelain/15'}
								>
									<ShapeIcon
										shape={s}
										size={22}
									/>
									<span className='sr-only'>{tb.shapes.includes(s) ? t(`shape.${s}`) : ''}</span>
								</span>
							))}
						</span>
					) : (
						<span className='text-porcelain/45'>{t('common.bespoke')}</span>
					),
			},
			{
				key: 'sizes',
				label: t('selection.sizes'),
				value: (tb) =>
					tb.formats.map((f) => `${f.shape}:${f.dimension.from}-${f.dimension.to}:${f.thickness}`).join('|'),
				render: (tb) =>
					tb.formats.length ? (
						<ul className='space-y-1.5'>
							{tb.formats.map((f, i) => (
								<li key={i}>
									<span className='text-porcelain/50'>{t(`shape.${f.shape}`)} · </span>
									{tf('table.formatRange', {
										from: formatSize(f.dimension.from),
										to: formatSize(f.dimension.to),
									})}
								</li>
							))}
						</ul>
					) : (
						<span className='text-porcelain/45'>{t('common.onRequest')}</span>
					),
			},
		];
	}, [t, tf, stored]);

	const visibleRows =
		onlyDiff && tables.length > 1
			? rows.filter((r) => new Set(tables.map((tb) => r.value(tb))).size > 1)
			: rows;

	const sendSelection = () => {
		const entries = tables.map((tb) => ({ table: tb, config: resolveConfig(tb, stored) }));
		const body = [
			t('selection.waIntro'),
			'',
			...tablesList(entries, t, window.location.origin),
			'',
			t('wa.thanks'),
		].join('\n');
		window.open(whatsappHref(body), '_blank', 'noopener,noreferrer');
	};

	return (
		<>
			<PageIntro
				eyebrow={t('selection.eyebrow')}
				title={t('selection.title')}
				intro={t('selection.intro')}
			/>

			<section className='pb-32 md:pb-40'>
				{!ready ? (
					<div className='container-x h-[40vh]' />
				) : tables.length === 0 ? (
					<Reveal className='container-x'>
						<div className='stage flex flex-col items-center px-6 py-24 text-center md:py-32'>
							<span className='grid h-16 w-16 place-items-center rounded-full border border-porcelain/15 text-sunshine'>
								<Icon
									name='heart'
									size={24}
								/>
							</span>
							<h2 className='mt-8 font-display text-[clamp(2rem,4vw,3rem)] leading-tight'>
								{t('selection.emptyTitle')}
							</h2>
							<p className='lead mt-4 max-w-md'>{t('selection.emptyText')}</p>
							<Link
								href='/tables'
								className='btn-primary mt-10'
							>
								{t('selection.explore')}
								<Icon
									name='arrow-right'
									size={16}
								/>
							</Link>
						</div>
					</Reveal>
				) : (
					<>
						{/* Toolbar */}
						<div className='container-x mb-10 flex flex-col gap-6 border-y border-porcelain/[0.08] py-5 md:flex-row md:items-center md:justify-between'>
							<div className='flex items-center gap-8'>
								<span className='text-[11px] uppercase tracking-[0.2em] text-porcelain/50'>
									<span className='font-display text-2xl normal-case tracking-normal text-porcelain'>
										{tables.length}
									</span>{' '}
									{t('selection.saved')}
								</span>
								{tables.length > 1 && (
									<label className='flex cursor-pointer select-none items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-porcelain/70'>
										<input
											type='checkbox'
											checked={onlyDiff}
											onChange={(e) => setOnlyDiff(e.target.checked)}
											className='peer sr-only'
										/>
										<span className='relative h-5 w-9 rounded-full border border-porcelain/30 transition-colors peer-checked:border-sunshine peer-checked:bg-sunshine/20 peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-sunshine'>
											<span
												className={`absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full transition-all duration-300 ${
													onlyDiff ? 'left-[18px] bg-sunshine' : 'left-[3px] bg-porcelain/60'
												}`}
											/>
										</span>
										{t('selection.onlyDiff')}
									</label>
								)}
							</div>
							<div className='flex flex-wrap items-center gap-3'>
								<button
									type='button'
									onClick={clear}
									className='btn px-4 text-porcelain/60 hover:text-porcelain'
								>
									{t('selection.clear')}
								</button>
								<button
									type='button'
									onClick={sendSelection}
									className='btn-primary'
								>
									<Icon
										name='whatsapp'
										size={16}
									/>
									{t('selection.send')}
								</button>
							</div>
						</div>

						{/* Comparison */}
						<div
							className='no-scrollbar overflow-x-auto'
							data-lenis-prevent-horizontal
						>
							<div className='container-x'>
								<table className='w-max min-w-full border-collapse text-left'>
									<thead>
										<tr>
											<th className='sticky left-0 z-10 w-24 bg-ink-900 pr-3 align-bottom sm:w-40'>
												<span className='sr-only'>{t('selection.eyebrow')}</span>
											</th>
												{tables.map((tb) => (
													<th
														key={tb.slug}
														scope='col'
														className='w-[60vw] max-w-[320px] px-2 pb-6 align-top font-normal sm:w-[260px] sm:px-3 lg:w-[300px]'
													>
														<div className='group relative'>
															<Link
																href={`/tables/${tb.slug}`}
																className='block'
															>
																<div className='stage aspect-square'>
																	<div className='absolute inset-[10%] transition-transform duration-[1600ms] ease-lux group-hover:scale-[1.04]'>
																		<Image
																			src={tb.image.src}
																			alt={tableAlt(tb, lang, t(tb.collectionTitleKey))}
																			fill
																			sizes='300px'
																			className='table-shadow object-contain'
																		/>
																	</div>
																</div>
																<span className='mt-4 block font-display text-xl leading-snug transition-colors group-hover:text-sunshine lg:text-2xl'>
																	{tb.title}
																</span>
															</Link>
															<button
																type='button'
																onClick={() => remove(tb.slug)}
																aria-label={`${t('selection.remove')}: ${tb.title}`}
																title={t('selection.remove')}
																className='absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full border border-porcelain/15 bg-ink-900/50 text-porcelain/70 backdrop-blur-md transition-colors hover:border-porcelain/50 hover:text-porcelain'
															>
																<Icon
																	name='close'
																	size={16}
																/>
															</button>
														</div>
													</th>
												))}
										</tr>
									</thead>
									<tbody>
										{visibleRows.map((row) => (
											<tr
												key={row.key}
												className='border-t border-porcelain/[0.08]'
											>
												<th
													scope='row'
													className='sticky left-0 z-10 bg-ink-900 py-5 pr-3 align-top text-[10px] font-medium uppercase leading-relaxed tracking-[0.18em] text-porcelain/45 sm:text-[11px]'
												>
													{row.label}
												</th>
												{tables.map((tb) => (
													<td
														key={tb.slug}
														className='px-2 py-5 align-top text-[0.95rem] leading-relaxed text-porcelain/85 sm:px-3'
													>
														{row.render ? row.render(tb) : row.value(tb)}
													</td>
												))}
											</tr>
										))}
										<tr className='border-t border-porcelain/[0.08]'>
											<th className='sticky left-0 z-10 bg-ink-900' />
											{tables.map((tb) => (
												<td
													key={tb.slug}
													className='px-2 pt-6 sm:px-3'
												>
													<Link
														href={`/tables/${tb.slug}`}
														className='link-line text-[11px] uppercase tracking-[0.2em] text-porcelain/70 hover:text-porcelain'
													>
														{t('selection.details')}
														<Icon
															name='arrow-right'
															size={14}
														/>
													</Link>
												</td>
											))}
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</>
				)}
			</section>
		</>
	);
}
