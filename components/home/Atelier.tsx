'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import { Reveal, RevealLines } from '@/components/ui/Reveal';

const CARDS = [
	{
		href: '/ceramics',
		key: 'ceramics',
		src: '/assets/images/ceramics/2.jpg',
		className: 'lg:col-span-6',
	},
	{
		href: '/artists',
		key: 'artists',
		src: '/assets/images/artists/painting.jpg',
		className: 'lg:col-span-5 lg:col-start-8 lg:mt-40',
	},
] as const;

/** Ceramics and artists: two tall editorial cards, offset like a magazine spread. */
export default function Atelier() {
	const { t } = useI18n();
	return (
		<section className='container-x border-t border-porcelain/[0.07] py-28 md:py-40'>
			<Reveal>
				<p className='eyebrow-rule'>{t('atelier.eyebrow')}</p>
			</Reveal>
			<RevealLines
				lines={[t('atelier.title')]}
				className='mt-6 font-display text-[clamp(2.4rem,5vw,4.75rem)] leading-none'
			/>

			<div className='mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-8'>
				{CARDS.map((c, i) => (
					<Reveal
						key={c.key}
						delay={i * 0.12}
						className={c.className}
					>
						<Link
							href={c.href}
							className='group block'
						>
							<div className='relative aspect-[4/5] overflow-hidden bg-ink-800'>
								<Image
									src={c.src}
									alt={t(`atelier.${c.key}.alt`)}
									fill
									sizes='(max-width: 1024px) 100vw, 45vw'
									className='object-cover transition-transform duration-[1800ms] ease-lux group-hover:scale-[1.06]'
								/>
								<div className='absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent' />
								<span className='absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full border border-porcelain/30 text-porcelain backdrop-blur-sm transition-colors duration-500 group-hover:border-porcelain group-hover:bg-porcelain group-hover:text-ink-900'>
									<Icon
										name='arrow-up-right'
										size={18}
									/>
								</span>
							</div>
							<div className='mt-6 flex items-baseline gap-5'>
								<span className='text-[11px] tabular-nums tracking-[0.2em] text-sunshine/80'>
									{String(i + 1).padStart(2, '0')}
								</span>
								<div>
									<h3 className='font-display text-[clamp(1.9rem,3vw,2.75rem)] italic leading-none transition-colors duration-500 group-hover:text-sunshine'>
										{t(`atelier.${c.key}.title`)}
									</h3>
									<p className='mt-3 max-w-sm text-porcelain/60'>{t(`atelier.${c.key}.text`)}</p>
								</div>
							</div>
						</Link>
					</Reveal>
				))}
			</div>
		</section>
	);
}
