import type { Intensity } from './types';

/*
 * Penalties are only ever half a cup or one cup.
 * Cards mark each amount as `{1}` (one cup) or `{½}` (half a cup) at the standard level;
 * "Nhẹ nhàng" turns every penalty into half a cup and "Tới bến" turns every penalty into a full cup.
 */
export const INTENSITY_INFO: Record<Intensity, { label: string; hint: string }> = {
  LIGHT: { label: 'Nhẹ nhàng', hint: 'Mọi hình phạt chỉ nửa ly' },
  FUN: { label: 'Vui là chính', hint: 'Nửa ly hoặc 1 ly tùy lá bài' },
  WILD: { label: 'Tới bến', hint: 'Mọi hình phạt đều 1 ly' },
};

/** Cups to drink for a card amount (0.5 or 1) at the chosen intensity. */
export function scaleCups(base: number, intensity: Intensity): number {
  if (intensity === 'LIGHT') return 0.5;
  if (intensity === 'WILD') return 1;
  return base >= 1 ? 1 : 0.5;
}

export const cupLabel = (cups: number) => (cups === 0.5 ? 'nửa ly' : `${cups.toLocaleString('vi-VN')} ly`);

export const cupsText = (base: number, intensity: Intensity) => cupLabel(scaleCups(base, intensity));

export type TextPart = { text: string; bold?: boolean; sip?: boolean };

/** Splits card rule text into styled parts: `**bold**`, `{1}` (one cup) and `{½}` (half a cup). */
export function parseCardText(src: string, intensity: Intensity): TextPart[] {
  const parts: TextPart[] = [];
  const re = /\*\*(.+?)\*\*|\{(1|½)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push({ text: src.slice(last, m.index) });
    if (m[1] !== undefined) parts.push({ text: m[1], bold: true });
    else parts.push({ text: cupsText(m[2] === '½' ? 0.5 : 1, intensity), sip: true });
    last = re.lastIndex;
  }
  if (last < src.length) parts.push({ text: src.slice(last) });
  return parts;
}
