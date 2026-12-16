'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import { EASE, Reveal, RevealLines } from '@/components/ui/Reveal';

/** Made-to-measure: large photograph revealed like a curtain, with the craft details. */
export default function Bespoke() {
	const { t } = useI18n();
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
	const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
	const points = [1, 2, 3, 4].map((n) => t(`bespoke.point${n}`));

	return (
		<section className='container-x py-28 md:py-40'>
			<div className='grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16'>
				<motion.div
					ref={ref}
					initial={{ clipPath: 'inset(12% 12% 12% 12%)', opacity: 0 }}
					whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 1.6, ease: EASE }}
					className='relative aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:col-span-7 lg:aspect-[5/6]'
				>
					<motion.div
						style={{ y }}
						className='absolute -inset-y-[10%] inset-x-0'
					>
						<Image
							src='/assets/images/tables/4.jpeg'
							alt={t('bespoke.imageAlt')}
							fill
							sizes='(max-width: 1024px) 100vw, 58vw'
							className='object-cover'
						/>
					</motion.div>
					<div className='absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent' />
				</motion.div>

				<div className='lg:col-span-5'>
					<Reveal>
						<p className='eyebrow-rule'>{t('bespoke.eyebrow')}</p>
					</Reveal>
					<RevealLines
						lines={[t('bespoke.title')]}
						className='mt-6 font-display text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[1.02]'
					/>
					<Reveal delay={0.1}>
						<p className='lead mt-7'>{t('bespoke.text')}</p>
					</Reveal>
					<ul className='mt-10 border-t border-porcelain/10'>
						{points.map((p, i) => (
							<li
								key={p}
								className='border-b border-porcelain/10'
							>
								<Reveal
									delay={0.12 + i * 0.07}
									y={14}
									className='flex items-baseline gap-5 py-4'
								>
									<span className='text-[11px] tabular-nums tracking-[0.2em] text-sunshine/80'>
										{String(i + 1).padStart(2, '0')}
									</span>
									<span className='text-porcelain/85'>{p}</span>
								</Reveal>
							</li>
						))}
					</ul>
					<Reveal delay={0.3}>
						<Link
							href='/contact'
							className='btn-primary mt-10'
						>
							{t('bespoke.cta')}
							<Icon
								name='arrow-right'
								size={16}
							/>
						</Link>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
