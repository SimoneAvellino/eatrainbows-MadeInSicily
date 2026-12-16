import type { Config } from 'tailwindcss';

const config: Config = {
	content: [
		'./app/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./lib/**/*.{ts,tsx}',
	],
	theme: {
		extend: {
			fontFamily: {
				display: ['var(--font-display)', 'Georgia', 'serif'],
				sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
			},
			colors: {
				// Notte di lava: deep blue-blacks derived from the brand cobalt
				ink: {
					950: '#04060c',
					900: '#070a14',
					850: '#0a0f1d',
					800: '#0e1526',
					700: '#172038',
					600: '#232e4d',
				},
				// Brand palette (from the Sicilian tile palette)
				porcelain: '#ebe7df',
				sunshine: '#f8db74',
				turquoise: '#54b0ae',
				sky: '#7eaed2',
				cobalt: '#03267e',
			},
			fontSize: {
				eyebrow: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.28em' }],
			},
			transitionTimingFunction: {
				lux: 'cubic-bezier(0.22, 1, 0.36, 1)',
			},
			screens: {
				'3xl': '1680px',
			},
		},
	},
	plugins: [],
};

export default config;
