'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';

function Word({
	children,
	progress,
	range,
}: {
	children: string;
	progress: MotionValue<number>;
	range: [number, number];
}) {
	const opacity = useTransform(progress, range, [0.14, 1]);
	return (
		<motion.span
			style={{ opacity }}
			className='inline-block'
		>
			{children}&nbsp;
		</motion.span>
	);
}

/** The brand statement, lighting up word by word as it scrolls past. */
export default function Manifesto() {
	const { t } = useI18n();
	const ref = useRef<HTMLParagraphElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
	const words = t('manifesto.text').split(' ');

	return (
		<section className='container-x py-32 md:py-48'>
			<div className='grid gap-10 lg:grid-cols-12'>
				<Reveal className='lg:col-span-3'>
					<p className='eyebrow-rule'>{t('manifesto.eyebrow')}</p>
				</Reveal>
				<div className='lg:col-span-9'>
					<p
						ref={ref}
						className='font-display text-[clamp(1.85rem,3.9vw,3.6rem)] leading-[1.2] tracking-[-0.005em]'
					>
						<span className='sr-only'>{t('manifesto.text')}</span>
						<span aria-hidden='true'>
							{words.map((w, i) => (
								<Word
									key={i}
									progress={scrollYProgress}
									range={[i / words.length, (i + 1) / words.length]}
								>
									{w}
								</Word>
							))}
						</span>
					</p>
					<Reveal delay={0.1}>
						<Link
							href='/artists'
							className='link-line mt-12 text-[11px] font-medium uppercase tracking-[0.22em] text-porcelain/70 hover:text-porcelain'
						>
							{t('manifesto.link')}
							<Icon
								name='arrow-right'
								size={15}
							/>
						</Link>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
