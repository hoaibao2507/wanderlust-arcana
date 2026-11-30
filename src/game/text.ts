import type { Intensity } from './types';

export const INTENSITY_INFO: Record<Intensity, { label: string; hint: string; factor: number }> = {
  LIGHT: { label: 'Nhẹ nhàng', hint: 'Ngụm nhỏ, uống nước ngọt cũng vui', factor: 0.5 },
  FUN: { label: 'Vui là chính', hint: 'Mức tiêu chuẩn cho cả nhóm', factor: 1 },
  WILD: { label: 'Tới bến', hint: 'Số ngụm ×1.5 — chỉ cho dân cứng', factor: 1.5 },
};

export function scaleSips(base: number, intensity: Intensity): number {
  return Math.max(1, Math.round(base * INTENSITY_INFO[intensity].factor));
}

export type TextPart = { text: string; bold?: boolean; sip?: boolean };

/** Splits card rule text into styled parts: `**bold**` and `{n}` (sip counts). */
export function parseCardText(src: string, intensity: Intensity): TextPart[] {
  const parts: TextPart[] = [];
  const re = /\*\*(.+?)\*\*|\{(\d+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push({ text: src.slice(last, m.index) });
    if (m[1] !== undefined) parts.push({ text: m[1], bold: true });
    else parts.push({ text: `${scaleSips(Number(m[2]), intensity)} ngụm`, sip: true });
    last = re.lastIndex;
  }
  if (last < src.length) parts.push({ text: src.slice(last) });
  return parts;
}
