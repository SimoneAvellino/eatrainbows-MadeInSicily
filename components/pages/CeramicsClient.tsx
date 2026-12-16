'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { whatsappHref } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import PageIntro from '@/components/ui/PageIntro';
import { Reveal, RevealLines } from '@/components/ui/Reveal';

export default function CeramicsClient() {
	const { t } = useI18n();
	const details = [1, 2, 3].map((n) => t(`ceramics.d${n}`));

	return (
		<>
			<PageIntro
				eyebrow={t('ceramics.eyebrow')}
				title={t('ceramics.title')}
				intro={t('ceramics.intro')}
			/>

			<section className='container-x pb-28 md:pb-40'>
				<div className='grid gap-14 lg:grid-cols-12 lg:gap-8'>
					<Reveal className='lg:col-span-7'>
						<div className='relative aspect-[3/4] overflow-hidden bg-ink-800'>
							<Image
								src='/assets/images/ceramics/2.jpg'
								alt={t('atelier.ceramics.alt')}
								fill
								priority
								sizes='(max-width: 1024px) 100vw, 58vw'
								className='object-cover'
							/>
						</div>
					</Reveal>

					<div className='flex flex-col justify-between gap-14 lg:col-span-4 lg:col-start-9'>
						<Reveal delay={0.1}>
							<p className='font-display text-[clamp(1.6rem,2.4vw,2.2rem)] italic leading-[1.25]'>{t('ceramics.p1')}</p>
							<p className='lead mt-8'>{t('ceramics.p2')}</p>
						</Reveal>
						<Reveal delay={0.2}>
							<div className='relative ml-auto aspect-[9/16] w-2/3 overflow-hidden bg-ink-800 lg:w-full'>
								<Image
									src='/assets/images/ceramics/1.jpg'
									alt={t('ceramics.shopAlt')}
									fill
									sizes='(max-width: 1024px) 66vw, 30vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
					</div>
				</div>

				<div className='mt-24 grid gap-10 border-t border-porcelain/10 pt-10 md:mt-32 lg:grid-cols-12'>
					<Reveal className='lg:col-span-3'>
						<p className='eyebrow-rule'>{t('ceramics.details')}</p>
					</Reveal>
					<ul className='grid gap-10 sm:grid-cols-3 lg:col-span-9'>
						{details.map((d, i) => (
							<li key={d}>
								<Reveal delay={i * 0.08}>
									<span className='font-display text-5xl text-sunshine/90'>{String(i + 1).padStart(2, '0')}</span>
									<p className='mt-5 text-lg leading-snug text-porcelain/85'>{d}</p>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className='border-t border-porcelain/[0.07] bg-ink-950'>
				<div className='container-x flex flex-col gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-32'>
					<RevealLines
						lines={[t('ceramics.ctaTitle')]}
						className='max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.04]'
					/>
					<Reveal
						delay={0.1}
						className='flex flex-wrap gap-3'
					>
						<Link
							href='/contact'
							className='btn-ghost'
						>
							{t('ceramics.cta')}
							<Icon
								name='arrow-right'
								size={16}
							/>
						</Link>
						<a
							href={whatsappHref(t('ceramics.waMessage'))}
							target='_blank'
							rel='noreferrer noopener'
							className='btn-primary'
						>
							<Icon
								name='whatsapp'
								size={16}
							/>
							WhatsApp
						</a>
					</Reveal>
				</div>
			</section>
		</>
	);
}
