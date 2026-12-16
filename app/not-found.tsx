'use client';

import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import { Emblem, Icon } from '@/components/ui/Icon';

export default function NotFound() {
	const { t } = useI18n();
	return (
		<section className='container-x flex min-h-[80svh] flex-col items-center justify-center pb-24 pt-40 text-center'>
			<Emblem
				size={72}
				className='animate-[spin_40s_linear_infinite] text-sunshine/70'
			/>
			<p className='eyebrow mt-10'>404</p>
			<h1 className='mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05]'>{t('notFound.title')}</h1>
			<p className='lead mt-5 max-w-md'>{t('notFound.text')}</p>
			<div className='mt-10 flex flex-wrap justify-center gap-3'>
				<Link
					href='/tables'
					className='btn-primary'
				>
					{t('nav.tables')}
					<Icon
						name='arrow-right'
						size={16}
					/>
				</Link>
				<Link
					href='/'
					className='btn-ghost'
				>
					{t('common.backHome')}
				</Link>
			</div>
		</section>
	);
}
