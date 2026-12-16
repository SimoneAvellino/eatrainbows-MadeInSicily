'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-and-rise when the element scrolls into view. */
export function Reveal({
	delay = 0,
	y = 28,
	amount = 0.12,
	className,
	children,
	...rest
}: HTMLMotionProps<'div'> & { delay?: number; y?: number; amount?: number }) {
	return (
		<motion.div
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount, margin: '0px 0px -6% 0px' }}
			transition={{ duration: 1.1, ease: EASE, delay }}
			className={className}
			{...rest}
		>
			{children}
		</motion.div>
	);
}

/**
 * Headline whose lines slide up from behind a mask, one after the other.
 * `animateOnMount` plays immediately (hero), otherwise on scroll into view.
 * The in-view trigger sits on the wrapper: the masked lines themselves are
 * clipped, so they could never be observed as visible.
 */
export function RevealLines({
	lines,
	className,
	lineClassName,
	delay = 0,
	stagger = 0.12,
	animateOnMount = false,
	as = 'h2',
}: {
	lines: React.ReactNode[];
	className?: string;
	lineClassName?: (index: number) => string | undefined;
	delay?: number;
	stagger?: number;
	animateOnMount?: boolean;
	as?: 'h1' | 'h2' | 'h3' | 'p';
}) {
	const Tag = motion[as];
	const trigger = animateOnMount
		? { animate: 'show' }
		: { whileInView: 'show', viewport: { once: true, amount: 0.5 } };
	return (
		<Tag
			className={className}
			initial='hidden'
			{...trigger}
		>
			{lines.map((line, i) => (
				<span
					key={i}
					className='-mb-[0.12em] block overflow-hidden pb-[0.12em]'
				>
					<motion.span
						className={`block ${lineClassName?.(i) ?? ''}`}
						variants={{
							hidden: { y: '110%' },
							show: { y: '0%', transition: { duration: 1.2, ease: EASE, delay: delay + i * stagger } },
						}}
					>
						{line}
					</motion.span>
				</span>
			))}
		</Tag>
	);
}
