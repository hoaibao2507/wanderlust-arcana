// Rasterises public/icons/icon.svg into the PNG sizes the PWA manifest and iOS need.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const dir = new URL('../public/icons/', import.meta.url);
const svg = await readFile(new URL('icon.svg', dir));

const out = [
  ['icon-192.png', 192, 0],
  ['icon-512.png', 512, 0],
  ['apple-touch-icon.png', 180, 0],
  // Maskable icons need the artwork inside the central safe zone (~80%).
  ['icon-maskable-512.png', 512, 0.12],
];

for (const [name, size, pad] of out) {
  const inner = Math.round(size * (1 - pad * 2));
  const art = await sharp(svg, { density: 300 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#0B0E14' } })
    .composite([{ input: art, gravity: 'center' }])
    .png()
    .toFile(new URL(name, dir).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  console.log('wrote', name);
}
