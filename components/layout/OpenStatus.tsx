'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { isOpenNow } from '@/lib/contact';

/** "Open now / Closed now", computed in Taormina's time zone after mount. */
export default function OpenStatus({ className = '' }: { className?: string }) {
	const { t } = useI18n();
	const [open, setOpen] = useState<boolean | null>(null);

	useEffect(() => {
		const update = () => setOpen(isOpenNow());
		update();
		const id = window.setInterval(update, 60_000);
		return () => window.clearInterval(id);
	}, []);

	if (open === null) return null;
	return (
		<span className={`inline-flex items-center gap-2 ${className}`}>
			<span className='relative flex h-1.5 w-1.5'>
				{open && (
					<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-turquoise opacity-60' />
				)}
				<span
					className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
						open ? 'bg-turquoise' : 'bg-porcelain/30'
					}`}
				/>
			</span>
			{open ? t('hours.open') : t('hours.closed')}
		</span>
	);
}
