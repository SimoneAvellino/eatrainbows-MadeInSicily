import Link from 'next/link';

export default function Wordmark({
	className = '',
	onClick,
}: {
	className?: string;
	onClick?: () => void;
}) {
	return (
		<Link
			href='/'
			onClick={onClick}
			aria-label='Made in Sicily — Taormina, home'
			className={`group flex flex-col items-center leading-none ${className}`}
		>
			<span className='whitespace-nowrap pl-[0.24em] font-display text-[15px] uppercase tracking-[0.24em] transition-colors duration-500 group-hover:text-sunshine sm:text-[17px] lg:text-[19px]'>
				Made in Sicily
			</span>
			<span className='mt-[7px] pl-[0.6em] text-[8px] font-medium uppercase tracking-[0.6em] text-porcelain/55 lg:text-[9px]'>
				Taormina
			</span>
		</Link>
	);
}
