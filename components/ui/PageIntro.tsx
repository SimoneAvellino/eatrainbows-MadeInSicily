'use client';

import { motion } from 'framer-motion';
import { EASE, RevealLines } from './Reveal';

/** Opening block of inner pages: eyebrow, large serif title, lead paragraph. */
export default function PageIntro({
	eyebrow,
	title,
	intro,
	aside,
	children,
}: {
	eyebrow: string;
	title: string;
	intro?: string;
	aside?: React.ReactNode;
	children?: React.ReactNode;
}) {
	return (
		<section className='container-x pb-14 pt-36 md:pb-20 md:pt-48'>
			<motion.p
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 1, delay: 0.1 }}
				className='eyebrow-rule'
			>
				{eyebrow}
			</motion.p>
			<div className='mt-8 grid gap-10 lg:grid-cols-12 lg:items-end'>
				<RevealLines
					as='h1'
					animateOnMount
					delay={0.15}
					lines={[title]}
					className='font-display text-[clamp(2.75rem,7vw,6.75rem)] leading-[0.98] tracking-[-0.01em] lg:col-span-8'
				/>
				{(intro || aside) && (
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
						className='lg:col-span-4 lg:pb-3'
					>
						{intro && <p className='lead'>{intro}</p>}
						{aside}
					</motion.div>
				)}
			</div>
			{children}
		</section>
	);
}
