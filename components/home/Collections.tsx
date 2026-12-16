'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { collections } from '@/lib/catalog';
import { Icon } from '@/components/ui/Icon';
import { Reveal, RevealLines } from '@/components/ui/Reveal';

/** Editorial index of the four collections; a fan of pieces opens on hover. */
export default function Collections() {
	const { t } = useI18n();

	return (
		<section className='container-x py-28 md:py-40'>
			<div className='mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between'>
				<div>
					<Reveal>
						<p className='eyebrow-rule'>{t('collections.eyebrow')}</p>
					</Reveal>
					<RevealLines
						lines={[t('collections.title')]}
						className='mt-6 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.75rem)] leading-[1.02]'
					/>
				</div>
				<Reveal delay={0.1}>
					<Link
						href='/tables'
						className='link-line shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-porcelain/70 hover:text-porcelain'
					>
						{t('collections.all')}
						<Icon
							name='arrow-right'
							size={15}
						/>
					</Link>
				</Reveal>
			</div>

			<ul className='border-b border-porcelain/10'>
				{collections.map((c, i) => {
					const fan = c.tables.filter((tb) => tb.shape === 'circle').slice(0, 3);
					return (
						<li
							key={c.slug}
							className='border-t border-porcelain/10'
						>
							<Reveal
								delay={i * 0.06}
								amount={0.4}
							>
								<Link
									href={`/tables?collection=${c.slug}`}
									className='group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 py-8 md:grid-cols-12 md:gap-x-8 md:py-11'
								>
									<span className='self-start pt-2 text-[11px] tabular-nums tracking-[0.24em] text-sunshine/80 md:col-span-1 md:self-center md:pt-0'>
										{String(i + 1).padStart(2, '0')}
									</span>

									<span className='md:col-span-6'>
										<span className='block font-display text-[clamp(2rem,5.2vw,4.6rem)] italic leading-[1] transition-[color,transform] duration-700 ease-lux group-hover:translate-x-3 group-hover:text-sunshine'>
											{t(c.titleKey)}
										</span>
										<span className='mt-3 block text-[11px] uppercase tracking-[0.2em] text-porcelain/45 md:hidden'>
											{c.tables.length} {t('common.works')}
										</span>
									</span>

									<span className='hidden text-sm leading-relaxed text-porcelain/55 md:col-span-3 md:line-clamp-3'>
										{t(c.descKey)}
									</span>

									{/* Fan of pieces */}
									<span className='relative flex h-16 w-[6.5rem] shrink-0 items-center justify-end sm:h-20 sm:w-36 md:col-span-2 md:justify-self-end'>
										{fan.map((tb, k) => (
											<span
												key={tb.slug}
												className={`absolute top-1/2 h-14 w-14 -translate-y-1/2 transition-transform duration-700 ease-lux sm:h-[4.5rem] sm:w-[4.5rem] ${
													['', 'md:group-hover:-translate-x-[38%]', 'md:group-hover:-translate-x-[76%]'][k]
												}`}
												style={{
													right: `${k * 18}%`,
													zIndex: 3 - k,
												}}
											>
												<span
													className='block h-full w-full transition-transform duration-[900ms] ease-lux group-hover:rotate-[30deg]'
													style={{ transitionDelay: `${k * 60}ms` }}
												>
													<span className='relative block h-full w-full'>
														<Image
															src={tb.image.src}
															alt=''
															fill
															sizes='72px'
															className='object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.55)]'
														/>
													</span>
												</span>
											</span>
										))}
										<span className='sr-only'>
											{c.tables.length} {t('common.works')}
										</span>
									</span>
								</Link>
							</Reveal>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
