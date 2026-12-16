'use client';

import { motion, useAnimationControls } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { useSelection } from '@/components/selection/SelectionProvider';
import { Icon } from '@/components/ui/Icon';

/** Heart toggle that saves a table to the visitor's selection. */
export function SaveButton({ slug, className = '' }: { slug: string; className?: string }) {
	const { has, toggle, ready } = useSelection();
	const { t } = useI18n();
	const controls = useAnimationControls();
	const saved = ready && has(slug);

	return (
		<button
			type='button'
			onClick={(e) => {
				e.preventDefault();
				e.stopPropagation();
				const nowSaved = toggle(slug);
				if (nowSaved) controls.start({ scale: [1, 1.35, 0.9, 1], transition: { duration: 0.55 } });
			}}
			aria-pressed={saved}
			aria-label={saved ? t('save.remove') : t('save.add')}
			title={saved ? t('save.remove') : t('save.add')}
			className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition-colors duration-300 ${
				saved
					? 'border-sunshine/40 bg-ink-900/70 text-sunshine'
					: 'border-porcelain/15 bg-ink-900/40 text-porcelain/80 hover:border-porcelain/50 hover:text-porcelain'
			} ${className}`}
		>
			<motion.span
				animate={controls}
				className='grid place-items-center'
			>
				<Icon
					name='heart'
					size={17}
					filled={saved}
				/>
			</motion.span>
		</button>
	);
}

/** Full-width variant used on the table page. */
export function SaveButtonWide({ slug }: { slug: string }) {
	const { has, toggle, ready } = useSelection();
	const { t } = useI18n();
	const saved = ready && has(slug);
	return (
		<button
			type='button'
			onClick={() => toggle(slug)}
			aria-pressed={saved}
			className={`btn border transition-colors ${
				saved
					? 'border-sunshine/50 text-sunshine hover:border-sunshine'
					: 'border-porcelain/25 text-porcelain hover:border-porcelain'
			}`}
		>
			<Icon
				name='heart'
				size={16}
				filled={saved}
			/>
			{saved ? t('save.saved') : t('save.add')}
		</button>
	);
}
