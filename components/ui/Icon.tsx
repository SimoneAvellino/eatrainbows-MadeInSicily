import type { SVGProps } from 'react';
import type { Shape } from '@/lib/data/tables/types';

/**
 * One coherent icon family: 24px grid, thin 1.25 stroke, round joins.
 */
export type IconName =
	| 'arrow-right'
	| 'arrow-left'
	| 'arrow-up-right'
	| 'plus'
	| 'close'
	| 'menu'
	| 'heart'
	| 'compare'
	| 'phone'
	| 'mail'
	| 'pin'
	| 'clock'
	| 'check'
	| 'chevron-down'
	| 'whatsapp'
	| 'instagram'
	| 'facebook';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
	name: IconName;
	size?: number;
	filled?: boolean;
	strokeWidth?: number;
};

function glyph(name: IconName, filled: boolean) {
	switch (name) {
		case 'arrow-right':
			return (
				<>
					<path d='M4 12h16' />
					<path d='M14 6l6 6-6 6' />
				</>
			);
		case 'arrow-left':
			return (
				<>
					<path d='M20 12H4' />
					<path d='M10 6l-6 6 6 6' />
				</>
			);
		case 'arrow-up-right':
			return (
				<>
					<path d='M7 17L17 7' />
					<path d='M8.5 7H17v8.5' />
				</>
			);
		case 'plus':
			return (
				<>
					<path d='M12 4.5v15' />
					<path d='M4.5 12h15' />
				</>
			);
		case 'close':
			return (
				<>
					<path d='M6 6l12 12' />
					<path d='M18 6L6 18' />
				</>
			);
		case 'menu':
			return (
				<>
					<path d='M3.5 9h17' />
					<path d='M3.5 15h17' />
				</>
			);
		case 'heart':
			return (
				<path
					d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'
					fill={filled ? 'currentColor' : 'none'}
				/>
			);
		case 'compare':
			return (
				<>
					<rect x='3.5' y='4.5' width='17' height='15' />
					<path d='M12 4.5v15' />
				</>
			);
		case 'phone':
			return (
				<path d='M21.5 16.6v2.9a1.9 1.9 0 0 1-2.07 1.9 18.8 18.8 0 0 1-8.2-2.92 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.6 4.54 1.9 1.9 0 0 1 4.49 2.5h2.86a1.9 1.9 0 0 1 1.9 1.63c.12.92.35 1.82.67 2.68a1.9 1.9 0 0 1-.43 2l-1.2 1.2a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.43c.86.32 1.76.55 2.68.67a1.9 1.9 0 0 1 1.63 1.93z' />
			);
		case 'mail':
			return (
				<>
					<rect x='3' y='5' width='18' height='14' />
					<path d='M3.5 6l8.5 7 8.5-7' />
				</>
			);
		case 'pin':
			return (
				<>
					<path d='M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z' />
					<circle cx='12' cy='10' r='2.25' />
				</>
			);
		case 'clock':
			return (
				<>
					<circle cx='12' cy='12' r='8.5' />
					<path d='M12 7.5V12l3 2' />
				</>
			);
		case 'check':
			return <path d='M5 12.5l4.5 4.5L19 7.5' />;
		case 'chevron-down':
			return <path d='M6 9l6 6 6-6' />;
		case 'whatsapp':
			return (
				<>
					<path d='M3.5 20.5l1.14-4.25A8.5 8.5 0 1 1 7.75 19.36z' />
					<path d='M9.1 8.3c.3-.3.8-.25 1 .15l.75 1.55c.12.28.05.6-.17.8l-.55.5a5.6 5.6 0 0 0 2.55 2.55l.5-.55c.2-.22.52-.29.8-.17l1.55.75c.4.2.45.7.15 1l-.6.6c-.6.6-1.5.75-2.3.4a8.9 8.9 0 0 1-4.6-4.6c-.35-.8-.2-1.7.4-2.3z' />
				</>
			);
		case 'instagram':
			return (
				<>
					<rect x='3.5' y='3.5' width='17' height='17' rx='5' />
					<circle cx='12' cy='12' r='4' />
					<circle cx='17.1' cy='6.9' r='0.5' fill='currentColor' />
				</>
			);
		case 'facebook':
			return (
				<path d='M15.5 3.5h-2.25A3.75 3.75 0 0 0 9.5 7.25V10H7v3.25h2.5v7.25h3.25v-7.25h2.5l.5-3.25h-3V7.75a.75.75 0 0 1 .75-.75h2z' />
			);
	}
}

export function Icon({
	name,
	size = 20,
	filled = false,
	strokeWidth = 1.25,
	className,
	...rest
}: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth={strokeWidth}
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'
			focusable='false'
			className={className}
			{...rest}
		>
			{glyph(name, filled)}
		</svg>
	);
}

/** Outline of a table top, used for filters and specs. */
export function ShapeIcon({
	shape,
	size = 22,
	className,
	strokeWidth = 1.25,
}: {
	shape: Shape;
	size?: number;
	className?: string;
	strokeWidth?: number;
}) {
	return (
		<svg
			width={size}
			height={size}
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth={strokeWidth}
			aria-hidden='true'
			focusable='false'
			className={className}
		>
			{shape === 'circle' && <circle cx='12' cy='12' r='8' />}
			{shape === 'ellipse' && <ellipse cx='12' cy='12' rx='9.5' ry='6' />}
			{shape === 'square' && <rect x='4.5' y='4.5' width='15' height='15' />}
			{shape === 'rectangle' && <rect x='2.5' y='7' width='19' height='10' />}
		</svg>
	);
}

/**
 * Brand emblem: a minimal, line-drawn Sicilian cart wheel.
 */
export function Emblem({ size = 40, className }: { size?: number; className?: string }) {
	const spokes = Array.from({ length: 12 }, (_, i) => {
		const a = (i * Math.PI) / 6;
		const r1 = 4.2;
		const r2 = 18.6;
		return (
			<line
				key={i}
				x1={24 + r1 * Math.cos(a)}
				y1={24 + r1 * Math.sin(a)}
				x2={24 + r2 * Math.cos(a)}
				y2={24 + r2 * Math.sin(a)}
			/>
		);
	});
	return (
		<svg
			width={size}
			height={size}
			viewBox='0 0 48 48'
			fill='none'
			stroke='currentColor'
			strokeWidth={0.9}
			aria-hidden='true'
			focusable='false'
			className={className}
		>
			<circle cx='24' cy='24' r='22' />
			<circle cx='24' cy='24' r='18.6' />
			<circle cx='24' cy='24' r='4.2' />
			<circle cx='24' cy='24' r='1.4' fill='currentColor' stroke='none' />
			{spokes}
		</svg>
	);
}
