'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import {
	AnimatePresence,
	motion,
	useMotionValueEvent,
	useScroll,
	useTransform,
} from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { turntableTable } from '@/lib/catalog';
import { EASE } from '@/components/ui/Reveal';

const STEPS = [1, 2, 3, 4] as const;

/**
 * Pinned section: a hand-painted cart-wheel table turns as the visitor scrolls,
 * while the four stages of the craft unfold beside it.
 */
export default function Turntable() {
	const { t } = useI18n();
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
	const rotate = useTransform(scrollYProgress, [0, 1], [-70, 290]);
	const scale = useTransform(scrollYProgress, [0, 0.25, 1], [0.84, 1, 1.02]);
	const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 0.8, 1]);
	const [step, setStep] = useState(0);

	useMotionValueEvent(scrollYProgress, 'change', (v) => {
		const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
		setStep((s) => (s === next ? s : next));
	});

	return (
		<section
			ref={ref}
			aria-label={t('process.eyebrow')}
			className='relative h-[420svh]'
		>
			<div className='sticky top-0 flex h-[100svh] items-center overflow-hidden'>
				<div className='container-x grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12'>
					{/* Text */}
					<div className='order-2 lg:order-1 lg:col-span-5'>
						<p className='eyebrow-rule'>{t('process.eyebrow')}</p>
						<h2 className='mt-6 hidden font-display text-[clamp(2.4rem,4.2vw,4rem)] leading-[1.02] lg:block'>
							{t('process.title')}
						</h2>

						<ol className='mt-6 flex gap-2 lg:mt-14'>
							{STEPS.map((n, i) => (
								<li
									key={n}
									className='flex-1'
								>
									<span className='block h-px w-full bg-porcelain/15'>
										<span
											className={`block h-full bg-sunshine transition-[width] duration-700 ease-lux ${
												i <= step ? 'w-full' : 'w-0'
											}`}
										/>
									</span>
									<span
										className={`mt-3 block text-[11px] tabular-nums tracking-[0.2em] transition-colors duration-500 ${
											i === step ? 'text-sunshine' : 'text-porcelain/35'
										}`}
									>
										{String(n).padStart(2, '0')}
									</span>
								</li>
							))}
						</ol>

						<div className='relative mt-6 min-h-[9.5rem] md:min-h-[11rem]'>
							<AnimatePresence mode='wait'>
								<motion.div
									key={step}
									initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
									animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
									exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
									transition={{ duration: 0.6, ease: EASE }}
								>
									<h3 className='font-display text-[clamp(2rem,3.4vw,3rem)] italic leading-none'>
										{t(`process.${STEPS[step]}.title`)}
									</h3>
									<p className='lead mt-5 max-w-md'>{t(`process.${STEPS[step]}.text`)}</p>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>

					{/* The turning table */}
					<div className='order-1 flex justify-center lg:order-2 lg:col-span-7'>
						<div className='relative aspect-square w-[min(74vw,46svh)] lg:w-[min(40vw,72svh)]'>
							<motion.div
								aria-hidden='true'
								style={{ opacity: glow }}
								className='absolute -inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(126,174,210,0.22)_0%,rgba(3,38,126,0.18)_35%,transparent_68%)]'
							/>
							<svg
								aria-hidden='true'
								viewBox='0 0 100 100'
								className='absolute -inset-[7%] h-[114%] w-[114%] -rotate-90'
							>
								<circle
									cx='50'
									cy='50'
									r='49'
									fill='none'
									stroke='rgba(235,231,223,0.1)'
									strokeWidth='0.18'
								/>
								<motion.circle
									cx='50'
									cy='50'
									r='49'
									fill='none'
									stroke='#f8db74'
									strokeWidth='0.3'
									style={{ pathLength: scrollYProgress }}
								/>
								{STEPS.map((n, i) => {
									const a = (i / STEPS.length) * Math.PI * 2;
									return (
										<circle
											key={n}
											cx={50 + 49 * Math.cos(a)}
											cy={50 + 49 * Math.sin(a)}
											r='0.9'
											className='transition-colors duration-500'
											fill={i <= step ? '#f8db74' : '#232e4d'}
										/>
									);
								})}
							</svg>
							<motion.div
								style={{ rotate, scale }}
								className='absolute inset-0'
							>
								<Image
									src={turntableTable.image.src}
									alt={turntableTable.title}
									fill
									sizes='(max-width: 1024px) 74vw, 40vw'
									className='table-shadow object-contain'
								/>
							</motion.div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
