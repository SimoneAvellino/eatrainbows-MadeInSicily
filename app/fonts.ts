import { Bodoni_Moda, Jost } from 'next/font/google';

// Display serif: Bodoni, a typeface born in Parma. High contrast, timeless, Italian.
export const fontDisplay = Bodoni_Moda({
	subsets: ['latin'],
	style: ['normal', 'italic'],
	axes: ['opsz'],
	variable: '--font-display',
	display: 'swap',
});

// Text sans: Jost, a geometric sans that stays highly readable at small sizes.
export const fontSans = Jost({
	subsets: ['latin'],
	variable: '--font-sans',
	display: 'swap',
});
