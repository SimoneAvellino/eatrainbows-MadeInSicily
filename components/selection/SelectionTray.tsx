'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/components/ui/Icon';
import { EASE } from '@/components/ui/Reveal';
import { useSelection } from './SelectionProvider';

/** Floating bar shown while browsing the catalogue once something is saved. */
export default function SelectionTray() {
	const pathname = usePathname() ?? '';
	const { tables, count, ready } = useSelection();
	const { t, tf } = useI18n();
	const show = ready && count > 0 && pathname.startsWith('/tables');

	return (
		<AnimatePresence>
			{show && (
				<motion.div
					initial={{ y: 120, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={{ y: 120, opacity: 0 }}
					transition={{ duration: 0.8, ease: EASE }}
					className='pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]'
				>
					<Link
						href='/selection'
						className='group pointer-events-auto flex items-center gap-3 whitespace-nowrap rounded-full bg-porcelain py-2 pl-2 pr-5 sm:gap-4 sm:pr-6 text-ink-900 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] transition-colors duration-500 hover:bg-sunshine'
					>
						<span className='flex -space-x-3'>
							{tables.slice(-3).map((tb) => (
								<span
									key={tb.slug}
									className='relative h-10 w-10 overflow-hidden rounded-full border-2 border-porcelain bg-ink-800 transition-colors duration-500 group-hover:border-sunshine'
								>
									<Image
										src={tb.image.src}
										alt=''
										fill
										sizes='40px'
										className='object-cover'
									/>
								</span>
							))}
						</span>
						<motion.span
							key={count}
							initial={{ opacity: 0, y: 6 }}
							animate={{ opacity: 1, y: 0 }}
							className='text-[13px] sm:text-sm'
						>
							{count === 1 ? t('selection.trayOne') : tf('selection.trayMany', { n: count })}
						</motion.span>
						<span className='h-4 w-px bg-ink-900/20' />
						<span className='flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]'>
							{t('selection.compare')}
							<Icon
								name='arrow-right'
								size={15}
								className='transition-transform duration-500 group-hover:translate-x-1'
							/>
						</span>
					</Link>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
