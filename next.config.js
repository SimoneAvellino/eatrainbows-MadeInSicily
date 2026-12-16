/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		unoptimized: true,
	},
	reactStrictMode: true,
	async redirects() {
		return [
			// The old placeholder products page now lives in the catalogue
			{ source: '/products', destination: '/tables', permanent: true },
		];
	},
};

module.exports = nextConfig;
