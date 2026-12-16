'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import { EASE, RevealLines } from '@/components/ui/Reveal';

export default function Hero() {
	const { t } = useI18n();
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
	const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
	const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
	const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

	return (
		<section
			ref={ref}
			className='relative h-[100svh] min-h-[620px] overflow-hidden bg-ink-950'
		>
			{/* Photograph: settles in slowly, then drifts with scroll */}
			<motion.div
				style={{ y: imageY }}
				className='absolute inset-0'
			>
				<motion.div
					initial={{ scale: 1.2, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ duration: 2.8, ease: EASE }}
					className='absolute inset-0'
				>
					<picture>
						<source
							media='(max-aspect-ratio: 1/1)'
							srcSet='/assets/images/hero_sicily_vertical.webp'
						/>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src='/assets/images/hero_sicily.webp'
							alt={t('hero.imageAlt')}
							fetchPriority='high'
							className='h-full w-full object-cover'
						/>
					</picture>
				</motion.div>
			</motion.div>

			{/* Night grading: cobalt tint + deep fade into the page */}
			<div className='absolute inset-0 bg-cobalt/25 mix-blend-multiply' />
			<div className='absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/25 to-ink-900' />
			<div className='absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_85%,rgba(7,10,20,0.85),transparent_65%)]' />

			<motion.div
				style={{ y: contentY, opacity: contentOpacity }}
				className='container-x relative z-10 flex h-full flex-col justify-end pb-[13svh] md:pb-[12svh]'
			>
				<motion.p
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1.2, delay: 0.9 }}
					className='eyebrow-rule'
				>
					{t('hero.eyebrow')}
				</motion.p>

				<RevealLines
					as='h1'
					animateOnMount
					delay={0.7}
					stagger={0.16}
					lines={[t('hero.line1'), t('hero.line2')]}
					lineClassName={(i) => (i === 1 ? 'italic text-porcelain/90' : undefined)}
					className='mt-7 max-w-[14ch] font-display text-[clamp(2.9rem,7.6vw,8rem)] leading-[0.98] tracking-[-0.015em] md:max-w-none'
				/>

				<motion.div
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.2, ease: EASE, delay: 1.35 }}
					className='mt-9 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between'
				>
					<p className='max-w-md text-[1.0625rem] leading-relaxed text-porcelain/75'>{t('hero.sub')}</p>
					<div className='flex flex-wrap gap-3'>
						<Link
							href='/tables'
							className='btn-primary'
						>
							{t('hero.cta')}
							<Icon
								name='arrow-right'
								size={16}
							/>
						</Link>
						<Link
							href='/contact'
							className='btn-ghost hidden sm:inline-flex'
						>
							{t('hero.cta2')}
						</Link>
					</div>
				</motion.div>
			</motion.div>

			{/* Scroll cue */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 1, delay: 2 }}
				aria-hidden='true'
				className='absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex'
			>
				<span className='text-[10px] uppercase tracking-[0.3em] text-porcelain/50'>{t('common.scroll')}</span>
				<span className='relative h-14 w-px overflow-hidden bg-porcelain/15'>
					<motion.span
						className='absolute inset-x-0 top-0 h-1/2 bg-sunshine'
						animate={{ y: ['-100%', '200%'] }}
						transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
					/>
				</span>
			</motion.div>
		</section>
	);
}
