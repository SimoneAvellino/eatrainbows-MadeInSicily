'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { getCollection, getTable, type CatalogTable, type Collection } from '@/lib/catalog';
import { whatsappHref } from '@/lib/contact';
import { tableMessage } from '@/lib/tableConfig';
import { useTableConfig } from '@/components/selection/useTableConfigs';
import { Icon } from '@/components/ui/Icon';
import { EASE, Reveal } from '@/components/ui/Reveal';
import TableCard, { tableAlt } from './TableCard';
import TableConfigurator from './TableConfigurator';
import { SaveButtonWide } from './SaveButton';

export default function TableDetailClient({ slug }: { slug: string }) {
	const table = getTable(slug);
	const collection = table ? getCollection(table.collectionSlug) : undefined;
	if (!table || !collection) return null;
	return (
		<TableDetail
			table={table}
			collection={collection}
		/>
	);
}

function TableDetail({ table, collection }: { table: CatalogTable; collection: Collection }) {
	const { t, lang } = useI18n();
	const [config, setConfig] = useTableConfig(table);
	const slug = table.slug;

	const collectionTitle = t(collection.titleKey);
	const round = table.shape === 'circle' || table.shape === 'ellipse';
	const siblings = collection.tables;
	const index = siblings.findIndex((s) => s.slug === slug);
	const prev = siblings[(index - 1 + siblings.length) % siblings.length];
	const next = siblings[(index + 1) % siblings.length];
	const related = [1, 2, 3, 4]
		.map((o) => siblings[(index + o) % siblings.length])
		.filter((s, i, arr) => s.slug !== slug && arr.findIndex((x) => x.slug === s.slug) === i)
		.slice(0, 3);

	const specs = [
		{ label: t('table.dimension'), value: table.dimension },
		{ label: t('table.weight'), value: table.weight },
		{ label: t('table.thickness'), value: table.thickness },
		{ label: t('table.technique'), value: table.paintingTechniqueKey ? t(table.paintingTechniqueKey) : '' },
	];

	const requestInfo = () => {
		window.open(
			whatsappHref(tableMessage(table, config, t, window.location.origin)),
			'_blank',
			'noopener,noreferrer'
		);
	};

	return (
		<>
			<section className='container-x pb-24 pt-28 md:pt-36 lg:pb-32'>
				{/* Breadcrumb */}
				<motion.nav
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.8 }}
					aria-label='Breadcrumb'
					className='mb-10 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-porcelain/45 md:mb-14'
				>
					<Link
						href='/tables'
						className='link-line hover:text-porcelain'
					>
						{t('catalog.eyebrow')}
					</Link>
					<span className='h-px w-5 bg-porcelain/25' />
					<Link
						href={`/tables?collection=${collection.slug}`}
						className='link-line hover:text-porcelain'
					>
						{collectionTitle}
					</Link>
					<span className='h-px w-5 bg-porcelain/25' />
					<span
						aria-current='page'
						className='text-porcelain/80'
					>
						{table.title}
					</span>
				</motion.nav>

				<div className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
					{/* The piece */}
					<div className='lg:col-span-7'>
						<div className='stage mx-auto aspect-square w-full max-w-[760px]'>
							<motion.div
								initial={{ opacity: 0, scale: 0.88, rotate: round ? -28 : 0 }}
								animate={{ opacity: 1, scale: 1, rotate: 0 }}
								transition={{ duration: 1.8, ease: EASE }}
								className='absolute inset-[11%]'
							>
								<Image
									src={table.image.src}
									alt={tableAlt(table, lang, collectionTitle)}
									fill
									priority
									sizes='(max-width: 1024px) 90vw, 46vw'
									className='table-shadow object-contain'
								/>
							</motion.div>
						</div>
					</div>

					{/* Details */}
					<motion.div
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
						className='self-start lg:sticky lg:top-[calc(var(--header-offset)+2rem)] lg:col-span-5 lg:transition-[top] lg:duration-700'
					>
						<p className='eyebrow-rule'>
							{collectionTitle}
							<span className='tabular-nums text-porcelain/40'>
								{String(index + 1).padStart(2, '0')} / {String(siblings.length).padStart(2, '0')}
							</span>
						</p>
						<h1 className='mt-6 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[1] tracking-[-0.01em]'>
							{table.title}
						</h1>
						<p className='mt-6 text-porcelain/60'>{t(collection.descKey)}</p>

						<p className='mt-10 text-[11px] uppercase tracking-[0.2em] text-porcelain/45'>{t('table.photoModel')}</p>
						<dl className='mt-4 border-t border-porcelain/10'>
							{specs.map((s) => (
								<div
									key={s.label}
									className='grid grid-cols-[8.5rem_1fr] gap-4 border-b border-porcelain/10 py-4 sm:grid-cols-[10rem_1fr]'
								>
									<dt className='pt-0.5 text-[11px] uppercase tracking-[0.2em] text-porcelain/45'>{s.label}</dt>
									<dd className={s.value ? 'text-porcelain/90' : 'text-porcelain/45'}>
										{s.value || t('common.onRequest')}
									</dd>
								</div>
							))}
						</dl>

						<TableConfigurator
							table={table}
							config={config}
							onChange={setConfig}
						/>

						<div className='mt-12 grid gap-3 sm:grid-cols-2'>
							<button
								type='button'
								onClick={requestInfo}
								className='btn-primary'
							>
								<Icon
									name='whatsapp'
									size={16}
								/>
								{t('table.request')}
							</button>
							<SaveButtonWide slug={table.slug} />
						</div>

						<p className='mt-10 flex gap-4 border-t border-porcelain/10 pt-6 text-sm text-porcelain/55'>
							<Icon
								name='plus'
								size={16}
								className='mt-1 shrink-0 text-sunshine/80'
							/>
							{t('table.note')}
						</p>
					</motion.div>
				</div>
			</section>

			{/* Previous / next */}
			{siblings.length > 1 && (
				<nav
					aria-label={collectionTitle}
					className='border-y border-porcelain/[0.08]'
				>
					<div className='container-x grid grid-cols-2'>
						{[
							{ item: prev, label: t('table.prev'), dir: 'prev' as const },
							{ item: next, label: t('table.next'), dir: 'next' as const },
						].map(({ item, label, dir }) => (
							<Link
								key={dir}
								href={`/tables/${item.slug}`}
								className={`group flex flex-col gap-3 py-10 md:py-14 ${
									dir === 'next' ? 'items-end border-l border-porcelain/[0.08] pl-5 text-right' : 'pr-5'
								}`}
							>
								<span className='flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-porcelain/45'>
									{dir === 'prev' && (
										<Icon
											name='arrow-left'
											size={16}
											className='transition-transform duration-500 group-hover:-translate-x-1'
										/>
									)}
									{label}
									{dir === 'next' && (
										<Icon
											name='arrow-right'
											size={16}
											className='transition-transform duration-500 group-hover:translate-x-1'
										/>
									)}
								</span>
								<span className='font-display text-xl transition-colors duration-500 group-hover:text-sunshine sm:text-3xl md:text-4xl'>
									{item.title}
								</span>
							</Link>
						))}
					</div>
				</nav>
			)}

			{/* Related */}
			{related.length > 0 && (
				<section className='container-x py-24 md:py-32'>
					<div className='mb-12 flex items-end justify-between gap-6 md:mb-16'>
						<h2 className='font-display text-[clamp(2rem,4vw,3.25rem)] leading-none'>{t('table.related')}</h2>
						<Link
							href={`/tables?collection=${collection.slug}`}
							className='link-line hidden shrink-0 text-[11px] uppercase tracking-[0.2em] text-porcelain/60 hover:text-porcelain sm:inline-flex'
						>
							{collectionTitle}
							<Icon
								name='arrow-right'
								size={15}
							/>
						</Link>
					</div>
					<div className='grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8'>
						{related.map((r, i) => (
							<Reveal
								key={r.slug}
								delay={i * 0.08}
								className={i === 2 ? 'hidden lg:block' : ''}
							>
								<TableCard table={r} />
							</Reveal>
						))}
					</div>
				</section>
			)}
		</>
	);
}
