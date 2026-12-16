'use client';

import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { CONTACT, whatsappHref } from '@/lib/contact';
import { Emblem, Icon } from '@/components/ui/Icon';
import { Reveal, RevealLines } from '@/components/ui/Reveal';
import OpenStatus from './OpenStatus';

export default function Footer() {
	const { t, lang } = useI18n();
	const phones = CONTACT.phones.filter((p) => !p.italianOnly || lang === 'it');
	const year = new Date().getFullYear();

	const heading = 'mb-5 text-eyebrow font-medium uppercase text-porcelain/45';

	return (
		<footer className='relative overflow-hidden border-t border-porcelain/[0.07] bg-ink-950'>
			<div className='container-x pt-24 md:pt-32'>
				{/* Invitation */}
				<div className='flex flex-col gap-10 border-b border-porcelain/[0.08] pb-16 md:pb-24 lg:flex-row lg:items-end lg:justify-between'>
					<RevealLines
						lines={t('footer.title').split('\n')}
						className='max-w-3xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02]'
					/>
					<Reveal
						delay={0.15}
						className='flex flex-wrap gap-3'
					>
						<a
							href={CONTACT.address.mapsHref}
							target='_blank'
							rel='noreferrer noopener'
							className='btn-ghost'
						>
							<Icon
								name='pin'
								size={16}
							/>
							{t('contact.directions')}
						</a>
						<a
							href={whatsappHref(t('contact.whatsappPreset'))}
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

				{/* Details */}
				<div className='grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8'>
					<div>
						<h3 className={heading}>{t('footer.atelier')}</h3>
						<a
							href={CONTACT.address.mapsHref}
							target='_blank'
							rel='noreferrer noopener'
							className='group block text-porcelain/80 transition-colors hover:text-porcelain'
						>
							{CONTACT.address.street}
							<br />
							{CONTACT.address.city}
							<span className='mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-porcelain/50 transition-colors group-hover:text-sunshine'>
								{t('contact.directions')}
								<Icon
									name='arrow-up-right'
									size={14}
								/>
							</span>
						</a>
					</div>

					<div>
						<h3 className={heading}>{t('contact.hours')}</h3>
						<p className='text-porcelain/80'>
							{t('hours.everyDay')}
							<br />
							{CONTACT.hours.open} — {CONTACT.hours.close}
						</p>
						<OpenStatus className='mt-3 text-[11px] uppercase tracking-[0.2em] text-porcelain/50' />
					</div>

					<div>
						<h3 className={heading}>{t('footer.contacts')}</h3>
						<ul className='space-y-1.5 text-porcelain/80'>
							{phones.map((p) => (
								<li key={p.href}>
									<a
										href={p.href}
										className='transition-colors hover:text-porcelain'
									>
										<span className='text-porcelain/45'>{p.name} · </span>
										{p.display}
									</a>
								</li>
							))}
							<li>
								<a
									href={whatsappHref(t('contact.whatsappPreset'))}
									target='_blank'
									rel='noreferrer noopener'
									className='inline-flex items-center gap-2.5 transition-colors hover:text-porcelain'
								>
									<Icon
										name='whatsapp'
										size={16}
									/>
									WhatsApp
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h3 className={heading}>{t('footer.follow')}</h3>
						<ul className='space-y-2 text-porcelain/80'>
							<li>
								<a
									href={CONTACT.social.instagram}
									target='_blank'
									rel='noreferrer noopener'
									className='inline-flex items-center gap-3 transition-colors hover:text-porcelain'
								>
									<Icon
										name='instagram'
										size={18}
									/>
									Instagram
								</a>
							</li>
							<li>
								<a
									href={CONTACT.social.facebook}
									target='_blank'
									rel='noreferrer noopener'
									className='inline-flex items-center gap-3 transition-colors hover:text-porcelain'
								>
									<Icon
										name='facebook'
										size={18}
									/>
									Facebook
								</a>
							</li>
						</ul>
					</div>
				</div>

				{/* Navigation */}
				<nav
					aria-label={t('footer.explore')}
					className='flex flex-wrap gap-x-8 gap-y-3 border-t border-porcelain/[0.08] py-8 text-[11px] font-medium uppercase tracking-[0.22em] text-porcelain/55'
				>
					{[
						{ href: '/', key: 'nav.home' },
						{ href: '/tables', key: 'nav.tables' },
						{ href: '/ceramics', key: 'nav.ceramics' },
						{ href: '/artists', key: 'nav.artists' },
						{ href: '/contact', key: 'nav.contact' },
						{ href: '/selection', key: 'nav.selection' },
					].map((l) => (
						<Link
							key={l.href}
							href={l.href}
							className='link-line transition-colors hover:text-porcelain'
						>
							{t(l.key)}
						</Link>
					))}
				</nav>
			</div>

			{/* Signature */}
			<div
				aria-hidden='true'
				className='pointer-events-none select-none overflow-hidden'
			>
				<div className='-mb-[0.18em] whitespace-nowrap text-center font-display text-[11.2vw] uppercase leading-[0.9] tracking-[-0.01em] bg-gradient-to-b from-porcelain/[0.14] to-porcelain/[0.01] bg-clip-text text-transparent'>
					Made in Sicily
				</div>
			</div>

			<div className='border-t border-porcelain/[0.07]'>
				<div className='container-x flex flex-col items-center justify-between gap-4 py-7 text-[11px] tracking-[0.08em] text-porcelain/40 sm:flex-row'>
					<span className='flex items-center gap-3'>
						<Emblem
							size={22}
							className='text-sunshine/70'
						/>
						© {year} Made in Sicily · Taormina
					</span>
					<span className='flex flex-wrap items-center justify-center gap-x-3 gap-y-2'>
						{t('footer.rights')}
						<span
							aria-hidden='true'
							className='h-3 w-px bg-porcelain/20'
						/>
						<a
							href='https://kodoolabs.com/'
							target='_blank'
							rel='noopener'
							className='group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-porcelain'
						>
							{t('footer.credit')}{' '}
							<span className='font-medium text-porcelain/70 transition-colors duration-300 group-hover:text-sunshine'>Kodoolabs</span>
							<Icon
								name='arrow-up-right'
								size={12}
								className='opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
							/>
						</a>
					</span>
				</div>
			</div>
		</footer>
	);
}
