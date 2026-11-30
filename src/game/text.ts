import type { Intensity } from './types';

export const INTENSITY_INFO: Record<Intensity, { label: string; hint: string; factor: number }> = {
  LIGHT: { label: 'Nhẹ nhàng', hint: 'Số ly giảm một nửa, uống nước ngọt cũng vui', factor: 0.5 },
  FUN: { label: 'Vui là chính', hint: 'Mức tiêu chuẩn cho cả nhóm', factor: 1 },
  WILD: { label: 'Tới bến', hint: 'Số ly ×1.5 — chỉ cho dân cứng', factor: 1.5 },
};

/** Cups to drink for a base amount, rounded to the nearest half cup (minimum half a cup). */
export function scaleCups(base: number, intensity: Intensity): number {
  return Math.max(0.5, Math.round(base * INTENSITY_INFO[intensity].factor * 2) / 2);
}

/** 0.5 → "nửa ly", 1 → "1 ly", 1.5 → "1 ly rưỡi". */
export function cupLabel(cups: number): string {
  if (cups === 0.5) return 'nửa ly';
  const whole = Math.floor(cups);
  return cups - whole >= 0.5 ? `${whole} ly rưỡi` : `${whole} ly`;
}

export const cupsText = (base: number, intensity: Intensity) => cupLabel(scaleCups(base, intensity));

export type TextPart = { text: string; bold?: boolean; sip?: boolean };

/** Splits card rule text into styled parts: `**bold**` and `{n}` (number of cups). */
export function parseCardText(src: string, intensity: Intensity): TextPart[] {
  const parts: TextPart[] = [];
  const re = /\*\*(.+?)\*\*|\{(\d+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push({ text: src.slice(last, m.index) });
    if (m[1] !== undefined) parts.push({ text: m[1], bold: true });
    else parts.push({ text: cupsText(Number(m[2]), intensity), sip: true });
    last = re.lastIndex;
  }
  if (last < src.length) parts.push({ text: src.slice(last) });
  return parts;
}
