'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection } from '@/components/selection/SelectionProvider';
import { Icon } from '@/components/ui/Icon';
import { EASE } from '@/components/ui/Reveal';
import { CONTACT } from '@/lib/contact';
import Wordmark from './Wordmark';
import { lockScroll } from './SmoothScroll';

const LINKS = [
	{ href: '/tables', key: 'nav.tables' },
	{ href: '/ceramics', key: 'nav.ceramics' },
	{ href: '/artists', key: 'nav.artists' },
	{ href: '/contact', key: 'nav.contact' },
] as const;

function LangSwitch({ className = '' }: { className?: string }) {
	const { lang, setLang, t } = useI18n();
	return (
		<div
			role='group'
			aria-label={t('common.language')}
			className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] ${className}`}
		>
			{(['it', 'en'] as const).map((l, i) => (
				<span
					key={l}
					className='flex items-center gap-3'
				>
					{i > 0 && <span className='h-3 w-px bg-porcelain/20' />}
					<button
						type='button'
						onClick={() => setLang(l)}
						aria-pressed={lang === l}
						aria-label={l === 'it' ? 'Italiano' : 'English'}
						lang={l}
						className={`uppercase transition-colors duration-300 ${
							lang === l ? 'text-porcelain' : 'text-porcelain/40 hover:text-porcelain/80'
						}`}
					>
						{l}
					</button>
				</span>
			))}
		</div>
	);
}

function SelectionLink() {
	const { count } = useSelection();
	const { t } = useI18n();
	return (
		<Link
			href='/selection'
			aria-label={`${t('nav.selection')} (${count})`}
			className='group relative grid h-10 w-10 place-items-center text-porcelain/85 transition-colors hover:text-porcelain'
		>
			<Icon
				name='heart'
				size={20}
				filled={count > 0}
				className={count > 0 ? 'text-sunshine' : ''}
			/>
			<AnimatePresence>
				{count > 0 && (
					<motion.span
						key={count}
						initial={{ scale: 0.4, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.4, opacity: 0 }}
						transition={{ type: 'spring', stiffness: 500, damping: 26 }}
						className='absolute right-0 top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-sunshine px-1 text-[10px] font-semibold leading-none text-ink-900'
					>
						{count}
					</motion.span>
				)}
			</AnimatePresence>
		</Link>
	);
}

export default function Header() {
	const pathname = usePathname() ?? '/';
	const { t } = useI18n();
	const [scrolled, setScrolled] = useState(false);
	const [hidden, setHidden] = useState(false);
	const [open, setOpen] = useState(false);
	const lastY = useRef(0);

	// Solid on scroll; hide while scrolling down, reveal on the way up.
	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 24);
			if (y > lastY.current + 6 && y > 240) setHidden(true);
			else if (y < lastY.current - 6 || y < 240) setHidden(false);
			lastY.current = y;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const isHidden = hidden && !open;
	useEffect(() => {
		document.documentElement.style.setProperty(
			'--header-offset',
			isHidden ? '0px' : 'var(--header-h)'
		);
	}, [isHidden]);

	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		lockScroll(open);
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('keydown', onKey);
			lockScroll(false);
		};
	}, [open]);

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
	const solid = (scrolled || open) && !isHidden;

	return (
		<>
			<header
				className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-700 ease-lux ${
					isHidden ? '-translate-y-full' : 'translate-y-0'
				} ${
					solid
						? 'border-porcelain/[0.07] bg-ink-900/80 backdrop-blur-xl'
						: 'border-transparent bg-transparent'
				}`}
			>
				<div className='container-x grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center'>
					{/* Left: desktop navigation / mobile menu toggle */}
					<nav
						aria-label={t('nav.main')}
						className='hidden lg:block'
					>
						<ul className='flex items-center gap-9'>
							{LINKS.map((l) => (
								<li key={l.href}>
									<Link
										href={l.href}
										aria-current={isActive(l.href) ? 'page' : undefined}
										className={`link-line text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
											isActive(l.href) ? 'text-porcelain' : 'text-porcelain/70 hover:text-porcelain'
										}`}
									>
										{t(l.key)}
									</Link>
								</li>
							))}
						</ul>
					</nav>
					<div className='lg:hidden'>
						<button
							type='button'
							onClick={() => setOpen((o) => !o)}
							aria-expanded={open}
							aria-controls='mobile-menu'
							aria-label={open ? t('nav.close') : t('nav.menu')}
							className='-ml-2 grid h-10 w-10 place-items-center text-porcelain'
						>
							<Icon
								name={open ? 'close' : 'menu'}
								size={22}
							/>
						</button>
					</div>

					<Wordmark />

					{/* Right: language + saved selection */}
					<div className='flex items-center justify-end gap-5 lg:gap-7'>
						<LangSwitch className='hidden lg:flex' />
						<SelectionLink />
					</div>
				</div>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						id='mobile-menu'
						role='dialog'
						aria-modal='true'
						aria-label={t('nav.menu')}
						initial={{ clipPath: 'inset(0 0 100% 0)' }}
						animate={{ clipPath: 'inset(0 0 0% 0)' }}
						exit={{ clipPath: 'inset(0 0 100% 0)' }}
						transition={{ duration: 0.8, ease: EASE }}
						className='fixed inset-0 z-40 flex flex-col bg-ink-950 pt-[var(--header-h)] lg:hidden'
					>
						<nav className='container-x flex flex-1 flex-col justify-center'>
							<ul>
								{[{ href: '/', key: 'nav.home' }, ...LINKS].map((l, i) => (
									<li
										key={l.href}
										className='overflow-hidden border-b border-porcelain/[0.08]'
									>
										<motion.div
											initial={{ y: '100%' }}
											animate={{ y: '0%' }}
											transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.07 }}
										>
											<Link
												href={l.href}
												onClick={() => setOpen(false)}
												className='flex items-baseline gap-5 py-5'
											>
												<span className='w-6 text-[11px] tabular-nums tracking-[0.2em] text-sunshine/80'>
													{String(i + 1).padStart(2, '0')}
												</span>
												<span
													className={`font-display text-[2.6rem] leading-none sm:text-5xl ${
														(l.href === '/' ? pathname === '/' : isActive(l.href)) ? 'italic text-sunshine' : ''
													}`}
												>
													{t(l.key)}
												</span>
											</Link>
										</motion.div>
									</li>
								))}
							</ul>
						</nav>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.8, delay: 0.6 }}
							className='container-x flex items-center justify-between pb-[max(2rem,env(safe-area-inset-bottom))] pt-6'
						>
							<LangSwitch />
							<div className='flex items-center gap-5 text-porcelain/70'>
								<a
									href={CONTACT.social.instagram}
									target='_blank'
									rel='noreferrer noopener'
									aria-label='Instagram'
								>
									<Icon name='instagram' />
								</a>
								<a
									href={CONTACT.social.facebook}
									target='_blank'
									rel='noreferrer noopener'
									aria-label='Facebook'
								>
									<Icon name='facebook' />
								</a>
								<a
									href={CONTACT.phones[0].href}
									aria-label={CONTACT.phones[0].display}
								>
									<Icon name='phone' />
								</a>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
