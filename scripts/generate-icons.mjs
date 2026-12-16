// Generates the favicon and app icons from the brand emblem (a line-drawn cart wheel).
// Usage: node scripts/generate-icons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const INK = '#070a14';
const GOLD = '#f8db74';

function emblemSvg(size, { padding = 0.2, stroke = 1.1, radius = 0 } = {}) {
	const spokes = Array.from({ length: 12 }, (_, i) => {
		const a = (i * Math.PI) / 6;
		const p = (r) => [24 + r * Math.cos(a), 24 + r * Math.sin(a)].map((v) => v.toFixed(3));
		const [x1, y1] = p(4.2);
		const [x2, y2] = p(18.6);
		return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
	}).join('');
	const inner = size * (1 - padding * 2);
	const scale = inner / 48;
	const offset = size * padding;
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${INK}"/>
  <g transform="translate(${offset} ${offset}) scale(${scale})" fill="none" stroke="${GOLD}" stroke-width="${stroke}" stroke-linecap="round">
    <circle cx="24" cy="24" r="22"/>
    <circle cx="24" cy="24" r="18.6"/>
    <circle cx="24" cy="24" r="4.2"/>
    <circle cx="24" cy="24" r="1.4" fill="${GOLD}" stroke="none"/>
    ${spokes}
  </g>
</svg>`);
}

const png = (size, opts) => sharp(emblemSvg(size, opts)).png().toBuffer();

/** Minimal ICO container holding PNG images (supported by all modern browsers). */
function ico(images) {
	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0);
	header.writeUInt16LE(1, 2);
	header.writeUInt16LE(images.length, 4);
	let offset = 6 + images.length * 16;
	const entries = images.map(({ size, data }) => {
		const e = Buffer.alloc(16);
		e.writeUInt8(size >= 256 ? 0 : size, 0);
		e.writeUInt8(size >= 256 ? 0 : size, 1);
		e.writeUInt16LE(1, 4);
		e.writeUInt16LE(32, 6);
		e.writeUInt32LE(data.length, 8);
		e.writeUInt32LE(offset, 12);
		offset += data.length;
		return e;
	});
	return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

// Small sizes: thicker strokes and less padding so the wheel stays legible.
const small = { padding: 0.08, stroke: 2.4 };
const favicon = ico([
	{ size: 16, data: await png(16, { padding: 0.04, stroke: 3 }) },
	{ size: 32, data: await png(32, small) },
	{ size: 48, data: await png(48, small) },
]);

await writeFile('app/favicon.ico', favicon);
await writeFile('public/icon-192.png', await png(192, { padding: 0.2, stroke: 1.3 }));
await writeFile('public/icon-512.png', await png(512, { padding: 0.2, stroke: 1.1 }));
await writeFile('public/apple-touch-icon.png', await png(180, { padding: 0.18, stroke: 1.4 }));
console.log('Icons written: app/favicon.ico, public/icon-192.png, public/icon-512.png, public/apple-touch-icon.png');
