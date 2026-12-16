'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import PageIntro from '@/components/ui/PageIntro';
import { Reveal, RevealLines } from '@/components/ui/Reveal';

export default function ArtistsClient() {
	const { t } = useI18n();
	const distinct = [1, 2, 3, 4].map((n) => t(`artists.d${n}`));
	const steps = [1, 2, 3, 4];

	return (
		<>
			<PageIntro
				eyebrow={t('artists.eyebrow')}
				title={t('artists.title')}
				intro={t('artists.intro')}
			/>

			<section className='container-x pb-28 md:pb-40'>
				<div className='grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16'>
					<Reveal className='lg:col-span-6'>
						<div className='relative aspect-square overflow-hidden bg-ink-800'>
							<Image
								src='/assets/images/artists/painting.jpg'
								alt={t('atelier.artists.alt')}
								fill
								priority
								sizes='(max-width: 1024px) 100vw, 48vw'
								className='object-cover'
							/>
						</div>
					</Reveal>
					<div className='lg:col-span-5 lg:col-start-8'>
						<Reveal>
							<blockquote className='font-display text-[clamp(1.9rem,3.2vw,3rem)] italic leading-[1.15]'>
								<span className='text-sunshine'>“</span>
								{t('artists.quote')}
								<span className='text-sunshine'>”</span>
							</blockquote>
						</Reveal>
						<Reveal delay={0.1}>
							<p className='lead mt-10'>{t('artists.p1')}</p>
							<p className='lead mt-6'>{t('artists.p2')}</p>
						</Reveal>
					</div>
				</div>
			</section>

			{/* What sets them apart */}
			<section className='border-t border-porcelain/[0.07] py-24 md:py-32'>
				<div className='container-x grid gap-12 lg:grid-cols-12'>
					<div className='lg:col-span-4'>
						<Reveal>
							<p className='eyebrow-rule'>{t('artists.eyebrow')}</p>
						</Reveal>
						<RevealLines
							lines={[t('artists.distinct')]}
							className='mt-6 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] leading-[1.05]'
						/>
					</div>
					<ul className='grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6'>
						{distinct.map((d, i) => (
							<li
								key={d}
								className='border-t border-porcelain/10'
							>
								<Reveal
									delay={i * 0.07}
									className='flex items-baseline gap-5 py-7'
								>
									<span className='text-[11px] tabular-nums tracking-[0.2em] text-sunshine/80'>
										{String(i + 1).padStart(2, '0')}
									</span>
									<span className='text-lg leading-snug text-porcelain/85'>{d}</span>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* The making of every piece */}
			<section className='border-t border-porcelain/[0.07] py-24 md:py-32'>
				<div className='container-x'>
					<RevealLines
						lines={[t('artists.processTitle')]}
						className='font-display text-[clamp(2.2rem,3.8vw,3.5rem)] leading-[1.05]'
					/>
					<ol className='mt-14 grid gap-px bg-porcelain/10 sm:grid-cols-2 lg:grid-cols-4'>
						{steps.map((n, i) => (
							<li
								key={n}
								className='bg-ink-900'
							>
								<Reveal
									delay={i * 0.08}
									className='flex h-full flex-col p-8 lg:p-10'
								>
									<span className='font-display text-5xl text-sunshine/90'>{String(n).padStart(2, '0')}</span>
									<h3 className='mt-10 font-display text-2xl italic'>{t(`process.${n}.title`)}</h3>
									<p className='mt-4 text-porcelain/60'>{t(`process.${n}.text`)}</p>
								</Reveal>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* Works */}
			<section className='container-x pb-28 md:pb-40'>
				<div className='grid gap-6 sm:grid-cols-2 lg:gap-8'>
					{[
						{ src: '/assets/images/collage_sea.jpg', alt: t('artists.tableAlt1') },
						{ src: '/assets/images/collage_couple.jpg', alt: t('artists.tableAlt2') },
					].map((img, i) => (
						<Reveal
							key={img.src}
							delay={i * 0.1}
							className={i === 1 ? 'sm:mt-24' : ''}
						>
							<div className='relative aspect-square overflow-hidden bg-ink-800'>
								<Image
									src={img.src}
									alt={img.alt}
									fill
									sizes='(max-width: 640px) 100vw, 50vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
					))}
				</div>
				<div className='mt-24 flex flex-col items-start gap-8 border-t border-porcelain/10 pt-12 md:flex-row md:items-end md:justify-between'>
					<RevealLines
						lines={[t('artists.ctaTitle')]}
						className='font-display text-[clamp(2.2rem,4.6vw,4.25rem)] leading-none'
					/>
					<Reveal delay={0.1}>
						<Link
							href='/tables'
							className='btn-primary'
						>
							{t('artists.cta')}
							<Icon
								name='arrow-right'
								size={16}
							/>
						</Link>
					</Reveal>
				</div>
			</section>
		</>
	);
}
