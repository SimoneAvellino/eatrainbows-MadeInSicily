'use client';

import { motion } from 'framer-motion';

/** Soft cross-fade between pages. Opacity only, so sticky and fixed elements keep working. */
export default function Template({ children }: { children: React.ReactNode }) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.7, ease: 'easeOut' }}
		>
			{children}
		</motion.div>
	);
}
