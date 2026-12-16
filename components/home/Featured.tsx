'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { featuredTables } from '@/lib/catalog';
import { Icon } from '@/components/ui/Icon';
import { Reveal, RevealLines } from '@/components/ui/Reveal';
import TableCard from '@/components/catalog/TableCard';

/** Horizontal gallery of selected pieces (swipe on mobile, arrows on desktop). */
export default function Featured() {
	const { t } = useI18n();
	const track = useRef<HTMLDivElement>(null);
	const [edges, setEdges] = useState({ start: true, end: false });

	const update = useCallback(() => {
		const el = track.current;
		if (!el) return;
		setEdges({
			start: el.scrollLeft < 8,
			end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
		});
	}, []);

	useEffect(() => {
		update();
		window.addEventListener('resize', update);
		return () => window.removeEventListener('resize', update);
	}, [update]);

	const move = (dir: 1 | -1) => {
		const el = track.current;
		if (!el) return;
		const card = el.querySelector<HTMLElement>('[data-card]');
		const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
		el.scrollBy({ left: dir * step * (window.innerWidth >= 1024 ? 2 : 1), behavior: 'smooth' });
	};

	const arrow =
		'grid h-12 w-12 place-items-center rounded-full border border-porcelain/20 text-porcelain transition-colors duration-300 hover:border-porcelain hover:bg-porcelain hover:text-ink-900 disabled:pointer-events-none disabled:opacity-30';

	return (
		<section className='overflow-hidden border-t border-porcelain/[0.07] py-28 md:py-40'>
			<div className='container-x mb-12 flex items-end justify-between gap-8 md:mb-16'>
				<div>
					<Reveal>
						<p className='eyebrow-rule'>{t('featured.eyebrow')}</p>
					</Reveal>
					<RevealLines
						lines={[t('featured.title')]}
						className='mt-6 font-display text-[clamp(2.4rem,5vw,4.75rem)] leading-none'
					/>
				</div>
				<div className='hidden gap-3 md:flex'>
					<button
						type='button'
						onClick={() => move(-1)}
						disabled={edges.start}
						aria-label={t('featured.prev')}
						className={arrow}
					>
						<Icon
							name='arrow-left'
							size={18}
						/>
					</button>
					<button
						type='button'
						onClick={() => move(1)}
						disabled={edges.end}
						aria-label={t('featured.next')}
						className={arrow}
					>
						<Icon
							name='arrow-right'
							size={18}
						/>
					</button>
				</div>
			</div>

			<div
				ref={track}
				onScroll={update}
				data-lenis-prevent-horizontal
				className='no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 sm:scroll-px-8 sm:gap-6 sm:px-8 lg:scroll-px-12 lg:px-12 xl:scroll-px-16 xl:px-16 min-[1520px]:scroll-px-[calc((100vw_-_1520px)/2_+_4rem)] min-[1520px]:px-[calc((100vw_-_1520px)/2_+_4rem)]'
			>
				{featuredTables.map((table, i) => (
					<div
						key={table.slug}
						data-card
						className='w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[29vw] xl:w-[25vw] 3xl:w-[22vw]'
					>
						<Reveal delay={Math.min(i, 4) * 0.08}>
							<TableCard
								table={table}
								showCollection
								sizes='(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 29vw'
							/>
						</Reveal>
					</div>
				))}
				<div
					aria-hidden='true'
					className='w-px shrink-0'
				/>
			</div>

			<div className='container-x mt-14 flex justify-center md:justify-start'>
				<Link
					href='/tables'
					className='btn-ghost'
				>
					{t('collections.all')}
					<Icon
						name='arrow-right'
						size={16}
					/>
				</Link>
			</div>
		</section>
	);
}
