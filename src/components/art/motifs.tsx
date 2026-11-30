import type { ReactNode } from 'react';
import type { Motif } from '../../game/types';

/**
 * Line-art emblems drawn in a 100×100 box. `g` is the gold paint (gradient url),
 * `a` the card's accent colour. The parent <g> sets stroke = gold, fill = none.
 */
type P = { g: string; a: string };

const sparkle = (x: number, y: number, s: number, g: string) => (
  <path
    d={`M${x} ${y - s} L${x + s * 0.25} ${y - s * 0.25} L${x + s} ${y} L${x + s * 0.25} ${y + s * 0.25} L${x} ${y + s} L${x - s * 0.25} ${y + s * 0.25} L${x - s} ${y} L${x - s * 0.25} ${y - s * 0.25} Z`}
    fill={g}
    stroke="none"
  />
);

export const MOTIFS: Record<Motif, (p: P) => ReactNode> = {
  compass: ({ g, a }) => (
    <>
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="33" strokeDasharray="2 4" strokeWidth="1.4" />
      {[0, 90, 180, 270].map((r) => (
        <line key={r} x1="50" y1="6" x2="50" y2="14" transform={`rotate(${r} 50 50)`} />
      ))}
      <path d="M50 16 L57 50 L50 50 Z" fill={g} />
      <path d="M50 16 L43 50 L50 50 Z" fill={a} fillOpacity=".6" />
      <path d="M50 84 L57 50 L43 50 Z" />
      <path d="M16 50 L50 45 L50 55 Z" strokeWidth="1.4" />
      <path d="M84 50 L50 45 L50 55 Z" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="4" fill={g} />
    </>
  ),
  map: ({ g, a }) => (
    <>
      <path d="M12 26 L36 18 L62 27 L88 19 L88 76 L62 84 L36 75 L12 83 Z" fill={a} fillOpacity=".12" />
      <line x1="36" y1="18" x2="36" y2="75" strokeWidth="1.4" />
      <line x1="62" y1="27" x2="62" y2="84" strokeWidth="1.4" />
      <path d="M20 70 Q30 50 44 58 T66 46 T78 34" strokeDasharray="3 4" />
      <path d="M73 28 L83 38 M83 28 L73 38" strokeWidth="3" stroke={a} />
      <circle cx="20" cy="70" r="3" fill={g} />
      <path d="M24 34 l4 -6 l4 6 z M30 40 l4 -6 l4 6 z" strokeWidth="1.3" />
    </>
  ),
  moon: ({ g, a }) => (
    <>
      <path d="M60 12 A39 39 0 1 0 60 88 A31 31 0 1 1 60 12 Z" fill={g} fillOpacity=".9" />
      <circle cx="36" cy="40" r="3" fill={a} fillOpacity=".5" stroke="none" />
      <circle cx="30" cy="62" r="4.5" fill={a} fillOpacity=".4" stroke="none" />
      {sparkle(78, 30, 7, g)}
      {sparkle(84, 62, 4, g)}
      {sparkle(70, 80, 3, g)}
    </>
  ),
  sun: ({ g, a }) => (
    <>
      {Array.from({ length: 16 }, (_, i) => (
        <line
          key={i}
          x1="50" y1={i % 2 ? 18 : 8} x2="50" y2="26"
          transform={`rotate(${i * 22.5} 50 50)`}
          strokeWidth={i % 2 ? 1.6 : 2.6}
        />
      ))}
      <circle cx="50" cy="50" r="20" fill={g} />
      <circle cx="50" cy="50" r="13" fill={a} fillOpacity=".35" stroke="none" />
      <path d="M42 46 q3 -3 6 0 M52 46 q3 -3 6 0 M44 56 q6 5 12 0" stroke="#3a2a08" strokeWidth="1.6" />
    </>
  ),
  star: ({ g, a }) => (
    <>
      <path d="M50 8 L57 43 L92 50 L57 57 L50 92 L43 57 L8 50 L43 43 Z" fill={g} />
      <path d="M50 22 L54 46 L78 50 L54 54 L50 78 L46 54 L22 50 L46 46 Z" transform="rotate(45 50 50)" fill={a} fillOpacity=".55" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="5" fill="#fff8dc" stroke="none" />
      {sparkle(18, 18, 5, g)}
      {sparkle(84, 82, 4, g)}
    </>
  ),
  chalice: ({ g, a }) => (
    <>
      <path d="M26 18 H74 Q74 52 50 57 Q26 52 26 18 Z" fill={a} fillOpacity=".2" />
      <path d="M30 26 Q50 33 70 26" strokeWidth="1.4" />
      <path d="M46 57 V74 M54 57 V74" />
      <circle cx="50" cy="65" r="3" fill={g} />
      <path d="M32 86 Q50 74 68 86 Z" fill={g} />
      <path d="M26 18 Q20 10 30 8" strokeWidth="1.4" />
      <circle cx="40" cy="40" r="2.5" fill={g} stroke="none" />
      <circle cx="58" cy="36" r="2" fill={g} stroke="none" />
      {sparkle(84, 20, 5, g)}
      {sparkle(16, 34, 3.5, g)}
    </>
  ),
  mug: ({ g, a }) => (
    <>
      <rect x="22" y="30" width="42" height="56" rx="5" fill={a} fillOpacity=".25" />
      <path d="M64 42 H74 Q82 42 82 52 V62 Q82 72 74 72 H64" strokeWidth="3" />
      <path d="M18 32 Q20 18 32 22 Q36 12 46 18 Q54 10 62 20 Q72 18 68 32 Z" fill="#fff8dc" fillOpacity=".85" />
      <line x1="34" y1="40" x2="34" y2="78" strokeWidth="1.4" />
      <line x1="44" y1="40" x2="44" y2="78" strokeWidth="1.4" />
      <line x1="54" y1="40" x2="54" y2="78" strokeWidth="1.4" />
      <circle cx="38" cy="60" r="1.6" fill={g} stroke="none" />
      <circle cx="49" cy="52" r="1.2" fill={g} stroke="none" />
    </>
  ),
  shield: ({ g, a }) => (
    <>
      <path d="M50 8 L84 21 V48 Q84 76 50 92 Q16 76 16 48 V21 Z" fill={a} fillOpacity=".25" strokeWidth="3" />
      <path d="M50 16 L76 26 V48 Q76 70 50 84 Q24 70 24 48 V26 Z" strokeWidth="1.3" />
      <path d="M58 30 A18 18 0 1 0 58 66 A14 14 0 1 1 58 30 Z" fill={g} />
      {sparkle(66, 40, 3.5, g)}
    </>
  ),
  mirror: ({ g, a }) => (
    <>
      <ellipse cx="50" cy="40" rx="27" ry="32" strokeWidth="3.4" />
      <ellipse cx="50" cy="40" rx="21" ry="26" fill={a} fillOpacity=".3" strokeWidth="1.2" />
      <path d="M38 26 Q44 20 52 20 M36 34 L40 30" stroke="#fff8dc" strokeWidth="2" />
      <path d="M50 72 V92 M42 92 H58" strokeWidth="3" />
      <circle cx="50" cy="6" r="3" fill={g} />
      <path d="M28 64 Q20 72 26 80 M72 64 Q80 72 74 80" strokeWidth="1.4" />
    </>
  ),
  hourglass: ({ g, a }) => (
    <>
      <rect x="22" y="8" width="56" height="7" rx="2" fill={g} />
      <rect x="22" y="85" width="56" height="7" rx="2" fill={g} />
      <path d="M30 15 Q30 40 48 50 Q30 60 30 85 M70 15 Q70 40 52 50 Q70 60 70 85" />
      <path d="M36 24 H64 Q60 40 50 47 Q40 40 36 24 Z" fill={a} fillOpacity=".55" stroke="none" />
      <path d="M33 82 Q50 66 67 82 Z" fill={g} stroke="none" />
      <line x1="50" y1="50" x2="50" y2="74" strokeDasharray="1 3" strokeWidth="1.6" />
      <line x1="25" y1="15" x2="25" y2="85" strokeWidth="1.4" />
      <line x1="75" y1="15" x2="75" y2="85" strokeWidth="1.4" />
    </>
  ),
  scepter: ({ g, a }) => (
    <>
      <line x1="50" y1="36" x2="50" y2="94" strokeWidth="4" />
      <path d="M44 50 H56 M45 70 H55 M46 88 H54" strokeWidth="2" />
      <circle cx="50" cy="24" r="13" fill={a} fillOpacity=".4" strokeWidth="2.6" />
      <path d="M37 24 H63 M50 11 V37" strokeWidth="1.2" />
      <path d="M36 36 Q50 44 64 36" />
      <path d="M50 4 L53 10 L50 13 L47 10 Z" fill={g} />
      <path d="M30 30 Q22 22 28 14 Q30 24 38 26 M70 30 Q78 22 72 14 Q70 24 62 26" strokeWidth="1.6" />
    </>
  ),
  wing: ({ g, a }) => (
    <>
      <path d="M14 74 Q22 30 84 16 Q74 30 78 34 Q64 38 70 46 Q56 50 62 58 Q48 60 52 68 Q36 68 38 76 Z" fill={a} fillOpacity=".25" />
      <path d="M22 66 Q40 40 76 24 M28 70 Q46 50 66 42 M34 72 Q48 60 58 56" strokeWidth="1.3" />
      <path d="M14 74 Q10 84 20 88 L40 88 Q30 82 38 76" fill={g} />
      {sparkle(84, 60, 5, g)}
      {sparkle(76, 78, 3, g)}
    </>
  ),
  dice: ({ g, a }) => (
    <>
      <path d="M50 12 L84 30 L50 48 L16 30 Z" fill={g} fillOpacity=".25" />
      <path d="M16 30 V68 L50 88 V48 Z" fill={a} fillOpacity=".25" />
      <path d="M84 30 V68 L50 88 V48 Z" fill={a} fillOpacity=".1" />
      <ellipse cx="50" cy="30" rx="5" ry="3" fill={g} stroke="none" />
      <circle cx="26" cy="46" r="3" fill={g} stroke="none" />
      <circle cx="40" cy="70" r="3" fill={g} stroke="none" />
      <circle cx="33" cy="58" r="3" fill={g} stroke="none" />
      <circle cx="60" cy="56" r="3" fill={g} stroke="none" />
      <circle cx="74" cy="48" r="3" fill={g} stroke="none" />
      <circle cx="60" cy="76" r="3" fill={g} stroke="none" />
      <circle cx="74" cy="68" r="3" fill={g} stroke="none" />
    </>
  ),
  camera: ({ g, a }) => (
    <>
      <rect x="12" y="30" width="76" height="52" rx="7" fill={a} fillOpacity=".2" strokeWidth="2.6" />
      <path d="M34 30 L40 20 H60 L66 30" />
      <circle cx="50" cy="56" r="18" strokeWidth="2.6" />
      <circle cx="50" cy="56" r="11" fill={g} fillOpacity=".35" />
      <circle cx="45" cy="51" r="3" fill="#fff8dc" stroke="none" />
      <rect x="72" y="36" width="9" height="6" rx="1" fill={g} stroke="none" />
      <path d="M18 24 L22 20 M14 18 L18 14" strokeWidth="1.6" />
    </>
  ),
  mask: ({ g, a }) => (
    <>
      <path d="M18 18 Q50 6 82 18 Q86 56 66 80 Q50 92 34 80 Q14 56 18 18 Z" fill={a} fillOpacity=".22" strokeWidth="2.6" />
      <path d="M30 40 Q37 33 44 40 Q37 44 30 40 Z" fill={g} />
      <path d="M56 40 Q63 33 70 40 Q63 44 56 40 Z" fill={g} />
      <path d="M34 60 Q50 76 66 60 Q50 68 34 60 Z" fill={g} />
      <path d="M28 30 Q36 26 44 30 M56 30 Q64 26 72 30" strokeWidth="1.4" />
      <path d="M18 22 Q8 30 12 40 M82 22 Q92 30 88 40" strokeWidth="1.4" />
    </>
  ),
  mountain: ({ g, a }) => (
    <>
      <circle cx="74" cy="24" r="8" fill={g} stroke="none" />
      <path d="M6 86 L36 30 L52 56 L64 40 L94 86 Z" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <path d="M28 45 L36 30 L44 44 L40 42 L36 46 L32 42 Z" fill="#fff8dc" stroke="none" />
      <path d="M58 50 L64 40 L70 50 L66 48 L62 51 Z" fill="#fff8dc" stroke="none" />
      <path d="M20 86 Q34 70 46 74 T72 86" strokeWidth="1.3" />
    </>
  ),
  wave: ({ g, a }) => (
    <>
      <path d="M8 80 Q14 40 44 28 Q72 18 84 40 Q70 30 58 38 Q48 46 58 56 Q66 62 74 54 Q72 72 52 74 Q30 76 8 80 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <path d="M56 46 Q60 40 66 44" strokeWidth="1.4" />
      <circle cx="80" cy="36" r="2.2" fill={g} stroke="none" />
      <circle cx="86" cy="44" r="1.6" fill={g} stroke="none" />
      <circle cx="74" cy="28" r="1.8" fill={g} stroke="none" />
      <path d="M6 90 Q18 84 30 90 T54 90 T78 90 T98 88" strokeWidth="1.6" />
    </>
  ),
  campfire: ({ g, a }) => (
    <>
      <path d="M50 14 Q66 36 60 52 Q72 46 70 34 Q82 54 66 72 H34 Q18 54 30 34 Q30 46 40 52 Q32 32 50 14 Z" fill={a} fillOpacity=".45" />
      <path d="M50 40 Q60 54 54 68 H46 Q40 54 50 40 Z" fill={g} />
      <path d="M18 88 L82 72 M18 72 L82 88" strokeWidth="5" stroke={g} />
      {sparkle(28, 22, 3, g)}
      {sparkle(76, 18, 4, g)}
    </>
  ),
  key: ({ g, a }) => (
    <>
      <circle cx="30" cy="30" r="16" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <circle cx="30" cy="30" r="7" />
      <circle cx="30" cy="12" r="4" fill={g} />
      <circle cx="12" cy="30" r="4" fill={g} />
      <path d="M41 41 L84 84" strokeWidth="4" />
      <path d="M70 70 L78 62 L82 66 L74 74 M78 78 L84 72 L88 76 L82 82" strokeWidth="2.6" />
    </>
  ),
  eye: ({ g, a }) => (
    <>
      <path d="M50 10 L90 82 H10 Z" strokeWidth="1.4" />
      <path d="M18 56 Q50 26 82 56 Q50 82 18 56 Z" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <circle cx="50" cy="56" r="12" fill={g} />
      <circle cx="50" cy="56" r="5" fill="#0B0E14" stroke="none" />
      <circle cx="46" cy="52" r="2" fill="#fff8dc" stroke="none" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1="50" y1="22" x2="50" y2="14" transform={`rotate(${(i - 3) * 22} 50 56)`} strokeWidth="1.4" />
      ))}
    </>
  ),
  crown: ({ g, a }) => (
    <>
      <path d="M14 34 L30 58 L50 22 L70 58 L86 34 L80 76 H20 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <rect x="18" y="76" width="64" height="10" rx="2" fill={g} />
      <circle cx="14" cy="32" r="4" fill={g} />
      <circle cx="50" cy="20" r="5" fill={g} />
      <circle cx="86" cy="32" r="4" fill={g} />
      <circle cx="50" cy="60" r="5" fill={a} />
      <circle cx="32" cy="66" r="3" fill={g} stroke="none" />
      <circle cx="68" cy="66" r="3" fill={g} stroke="none" />
    </>
  ),
  feather: ({ g, a }) => (
    <>
      <path d="M78 10 Q40 20 28 62 Q40 64 46 58 Q60 52 64 40 Q76 30 78 10 Z" fill={a} fillOpacity=".3" strokeWidth="2.4" />
      <path d="M78 10 Q50 40 18 92" strokeWidth="2" />
      <path d="M66 26 L58 26 M60 36 L48 38 M52 48 L40 50" strokeWidth="1.2" />
      <path d="M14 92 H38" strokeWidth="1.4" />
      <circle cx="22" cy="86" r="2" fill={g} />
      {sparkle(30, 26, 4, g)}
    </>
  ),
  lantern: ({ g, a }) => (
    <>
      <path d="M50 4 V12 M42 12 Q50 6 58 12" />
      <path d="M34 22 L42 12 H58 L66 22 Z" fill={g} />
      <rect x="32" y="22" width="36" height="52" rx="6" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <path d="M50 38 Q60 50 54 62 Q50 66 46 62 Q40 50 50 38 Z" fill={g} />
      <line x1="42" y1="22" x2="42" y2="74" strokeWidth="1.2" />
      <line x1="58" y1="22" x2="58" y2="74" strokeWidth="1.2" />
      <path d="M30 74 H70 L64 84 H36 Z" fill={g} />
      <circle cx="50" cy="52" r="30" stroke={a} strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 5" />
    </>
  ),
  bus: ({ g, a }) => (
    <>
      <path d="M10 70 V40 Q10 30 22 30 H80 Q90 30 90 44 V70 Z" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <rect x="18" y="38" width="14" height="12" rx="2" />
      <rect x="36" y="38" width="14" height="12" rx="2" />
      <rect x="54" y="38" width="14" height="12" rx="2" />
      <path d="M74 38 H84 V52 H74 Z" fill={g} fillOpacity=".4" />
      <line x1="10" y1="58" x2="90" y2="58" strokeWidth="1.3" />
      <circle cx="28" cy="72" r="8" fill="#0B0E14" strokeWidth="2.6" />
      <circle cx="72" cy="72" r="8" fill="#0B0E14" strokeWidth="2.6" />
      <rect x="26" y="18" width="18" height="12" rx="2" fill={g} fillOpacity=".5" />
      <rect x="48" y="22" width="14" height="8" rx="2" fill={a} fillOpacity=".6" />
      <line x1="20" y1="30" x2="70" y2="30" strokeWidth="1.2" />
    </>
  ),
  balloon: ({ g, a }) => (
    <>
      <path d="M50 6 Q82 6 82 38 Q82 56 60 70 H40 Q18 56 18 38 Q18 6 50 6 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <path d="M50 6 Q36 30 40 70 M50 6 Q64 30 60 70 M50 6 V70" strokeWidth="1.3" />
      <path d="M20 40 Q50 48 80 40" strokeWidth="1.3" />
      <path d="M40 70 L42 82 M60 70 L58 82" strokeWidth="1.3" />
      <rect x="40" y="82" width="20" height="12" rx="2" fill={g} />
      {sparkle(12, 70, 3.5, g)}
      {sparkle(88, 74, 4, g)}
    </>
  ),
  music: ({ g, a }) => (
    <>
      <path d="M26 20 Q14 50 30 78 H70 Q86 50 74 20" fill={a} fillOpacity=".2" strokeWidth="3" />
      <path d="M26 20 Q20 10 30 8 M74 20 Q80 10 70 8" strokeWidth="2.2" />
      <line x1="24" y1="30" x2="76" y2="30" strokeWidth="3" />
      {[38, 46, 54, 62].map((x) => (
        <line key={x} x1={x} y1="30" x2={x} y2="76" strokeWidth="1.2" />
      ))}
      <rect x="28" y="76" width="44" height="8" rx="2" fill={g} />
      <path d="M86 50 v-14 l8 -2 v12" strokeWidth="1.6" />
      <circle cx="84" cy="50" r="2.5" fill={g} stroke="none" />
    </>
  ),
  scroll: ({ g, a }) => (
    <>
      <path d="M24 16 H76 V80 H24 Z" fill={a} fillOpacity=".18" />
      <rect x="16" y="10" width="68" height="10" rx="5" fill={g} />
      <rect x="16" y="76" width="68" height="10" rx="5" fill={g} />
      {[32, 42, 52, 62].map((y, i) => (
        <line key={y} x1="32" y1={y} x2={i === 3 ? 56 : 68} y2={y} strokeWidth="1.6" />
      ))}
      <circle cx="66" cy="64" r="5" fill={a} />
    </>
  ),
  heart: ({ g, a }) => (
    <>
      <path d="M50 84 Q14 60 14 36 Q14 18 32 18 Q44 18 50 30 Q56 18 68 18 Q86 18 86 36 Q86 60 50 84 Z" fill={a} fillOpacity=".35" strokeWidth="2.6" />
      <circle cx="50" cy="46" r="6" fill={g} />
      <path d="M47 50 L44 64 H56 L53 50 Z" fill={g} />
      <path d="M14 36 Q4 30 6 20 M86 36 Q96 30 94 20" strokeWidth="1.4" />
      {sparkle(26, 30, 3, g)}
    </>
  ),
  plane: ({ g, a }) => (
    <>
      <path d="M90 14 L10 46 L38 56 Z" fill={g} fillOpacity=".55" />
      <path d="M90 14 L38 56 L46 84 Z" fill={a} fillOpacity=".35" />
      <path d="M38 56 L52 64 L46 84" />
      <path d="M30 70 Q18 78 22 90 M18 62 Q6 66 6 78" strokeDasharray="2 4" strokeWidth="1.6" />
    </>
  ),
  suitcase: ({ g, a }) => (
    <>
      <path d="M38 28 V18 Q38 14 42 14 H58 Q62 14 62 18 V28" strokeWidth="2.6" />
      <rect x="12" y="28" width="76" height="56" rx="6" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <line x1="30" y1="28" x2="30" y2="84" strokeWidth="3" />
      <line x1="70" y1="28" x2="70" y2="84" strokeWidth="3" />
      <circle cx="50" cy="50" r="9" fill={g} fillOpacity=".5" />
      <path d="M44 66 H56 V74 H44 Z" fill={a} />
      <circle cx="20" cy="40" r="4" fill={g} stroke="none" />
    </>
  ),
  bell: ({ g, a }) => (
    <>
      <path d="M50 8 V16" />
      <circle cx="50" cy="8" r="3" fill={g} />
      <path d="M50 16 Q28 18 28 46 Q28 66 16 74 H84 Q72 66 72 46 Q72 18 50 16 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <path d="M30 60 H70" strokeWidth="1.3" />
      <circle cx="50" cy="82" r="6" fill={g} />
      <path d="M10 40 Q6 50 10 60 M90 40 Q94 50 90 60 M4 36 Q-2 50 4 64 M96 36 Q102 50 96 64" strokeWidth="1.4" />
    </>
  ),
  tent: ({ g, a }) => (
    <>
      <path d="M50 14 L88 84 H12 Z" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <path d="M50 14 L40 84 M50 14 L60 84" strokeWidth="1.3" />
      <path d="M50 40 L38 84 H62 Z" fill="#0B0E14" />
      <path d="M50 40 Q56 62 62 84" strokeWidth="1.6" />
      <path d="M44 14 L50 6 L56 14" strokeWidth="1.6" />
      <line x1="4" y1="84" x2="96" y2="84" strokeWidth="1.6" />
      {sparkle(16, 22, 4, g)}
      {sparkle(84, 30, 3, g)}
    </>
  ),

  /* ── Travel, drinks & table-talk ── */
  speech: ({ g, a }) => (
    <>
      <path d="M18 14 H62 Q70 14 70 22 V48 Q70 56 62 56 H34 L20 68 V56 H18 Q10 56 10 48 V22 Q10 14 18 14 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <circle cx="26" cy="35" r="3.4" fill={g} stroke="none" />
      <circle cx="40" cy="35" r="3.4" fill={g} stroke="none" />
      <circle cx="54" cy="35" r="3.4" fill={g} stroke="none" />
      <path d="M48 44 H82 Q90 44 90 52 V72 Q90 80 82 80 H80 V92 L68 80 H48 Q40 80 40 72 V52 Q40 44 48 44 Z" fill="#0B0E14" fillOpacity=".55" strokeWidth="2.4" />
      <path d="M58 56 Q60 50 66 50 Q72 50 72 56 Q72 61 66 62 V66" strokeWidth="2.6" />
      <circle cx="66" cy="72" r="2.2" fill={g} stroke="none" />
      {sparkle(88, 22, 5, g)}
    </>
  ),
  phone: ({ g, a }) => (
    <>
      <rect x="28" y="8" width="44" height="84" rx="8" fill={a} fillOpacity=".2" strokeWidth="2.6" />
      <rect x="33" y="18" width="34" height="60" rx="2" strokeWidth="1.3" />
      <line x1="44" y1="13" x2="56" y2="13" strokeWidth="1.6" />
      <circle cx="50" cy="85" r="3" fill={g} />
      <rect x="36" y="24" width="20" height="8" rx="3" fill={g} fillOpacity=".7" stroke="none" />
      <rect x="44" y="36" width="20" height="8" rx="3" fill={a} fillOpacity=".8" stroke="none" />
      <rect x="36" y="48" width="16" height="8" rx="3" fill={g} fillOpacity=".7" stroke="none" />
      <rect x="48" y="60" width="16" height="8" rx="3" fill={a} fillOpacity=".8" stroke="none" />
      <path d="M80 22 Q86 16 90 22 M78 14 Q86 4 96 14" strokeWidth="1.6" />
      {sparkle(14, 30, 4, g)}
    </>
  ),
  mic: ({ g, a }) => (
    <>
      <rect x="36" y="8" width="28" height="42" rx="14" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <path d="M38 20 H62 M37 29 H63 M38 38 H62" strokeWidth="1.2" />
      <path d="M26 38 Q26 64 50 64 Q74 64 74 38" strokeWidth="2.4" />
      <line x1="50" y1="64" x2="50" y2="82" strokeWidth="2.6" />
      <path d="M34 88 H66" strokeWidth="4.5" stroke={g} />
      <path d="M84 24 V12 L92 10 V22" strokeWidth="1.6" />
      <circle cx="82" cy="24" r="2.6" fill={g} stroke="none" />
      <circle cx="90" cy="22" r="2.6" fill={g} stroke="none" />
      {sparkle(14, 24, 4.5, g)}
      {sparkle(18, 60, 2.8, g)}
    </>
  ),
  guitar: ({ g, a }) => (
    <g transform="rotate(35 50 50)">
      <rect x="46" y="6" width="8" height="34" fill={g} fillOpacity=".35" strokeWidth="1.6" />
      <rect x="43" y="0" width="14" height="9" rx="2" fill={g} />
      <path d="M50 34 Q64 34 64 46 Q64 53 58 56 Q72 60 72 72 Q72 90 50 90 Q28 90 28 72 Q28 60 42 56 Q36 53 36 46 Q36 34 50 34 Z" fill={a} fillOpacity=".35" strokeWidth="2.6" />
      <circle cx="50" cy="66" r="6.5" fill="#0B0E14" strokeWidth="1.6" />
      <path d="M48 8 V82 M52 8 V82" strokeWidth=".8" />
      <rect x="41" y="78" width="18" height="4" rx="1" fill={g} stroke="none" />
    </g>
  ),
  palm: ({ g, a }) => (
    <>
      <path d="M50 90 Q46 64 56 36" strokeWidth="5" />
      <path d="M47 80 H54 M47 70 H55 M49 60 H56 M51 50 H57" strokeWidth="1.2" />
      <path d="M56 36 Q40 18 16 28 Q36 26 56 36 Z" fill={a} fillOpacity=".45" />
      <path d="M56 36 Q68 14 90 20 Q70 22 56 36 Z" fill={a} fillOpacity=".45" />
      <path d="M56 36 Q32 38 22 58 Q36 42 56 36 Z" fill={g} fillOpacity=".35" />
      <path d="M56 36 Q80 38 88 58 Q76 42 56 36 Z" fill={g} fillOpacity=".35" />
      <path d="M56 36 Q52 18 60 6 Q60 22 56 36 Z" fill={a} fillOpacity=".45" />
      <circle cx="52" cy="40" r="3.6" fill={g} />
      <circle cx="59" cy="41" r="3.2" fill={g} />
      <path d="M22 90 Q50 80 82 90" strokeWidth="1.8" />
      <circle cx="20" cy="70" r="6" fill={g} fillOpacity=".5" stroke="none" />
    </>
  ),
  scooter: ({ g, a }) => (
    <>
      <circle cx="24" cy="74" r="11" fill="#0B0E14" strokeWidth="2.6" />
      <circle cx="76" cy="74" r="11" fill="#0B0E14" strokeWidth="2.6" />
      <circle cx="24" cy="74" r="3" fill={g} />
      <circle cx="76" cy="74" r="3" fill={g} />
      <path d="M32 24 L24 74" strokeWidth="2.6" />
      <path d="M30 30 Q44 46 38 66 H30 Q26 46 30 30 Z" fill={a} fillOpacity=".4" strokeWidth="2.2" />
      <path d="M36 66 H58" strokeWidth="3" />
      <path d="M56 68 Q52 50 68 48 H86 Q94 50 92 62 Q90 68 82 68 Z" fill={a} fillOpacity=".4" strokeWidth="2.4" />
      <path d="M58 46 Q72 38 86 44" strokeWidth="4.5" />
      <path d="M22 22 H40" strokeWidth="3" />
      <circle cx="31" cy="30" r="4" fill={g} />
      <path d="M2 48 H12 M4 56 H14 M2 64 H10" strokeWidth="1.4" />
    </>
  ),
  cheers: ({ g, a }) => (
    <>
      <g transform="rotate(10 30 88)">
        <path d="M16 32 H44 L40 88 H20 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
        <path d="M14 34 Q18 22 26 27 Q32 19 38 27 Q46 24 46 34 Z" fill="#fff8dc" fillOpacity=".85" />
        <circle cx="26" cy="56" r="1.6" fill={g} stroke="none" />
        <circle cx="33" cy="68" r="1.3" fill={g} stroke="none" />
      </g>
      <g transform="rotate(-10 70 88)">
        <path d="M56 32 H84 L80 88 H60 Z" fill={a} fillOpacity=".3" strokeWidth="2.6" />
        <path d="M54 34 Q58 22 66 27 Q72 19 78 27 Q86 24 86 34 Z" fill="#fff8dc" fillOpacity=".85" />
        <circle cx="66" cy="60" r="1.6" fill={g} stroke="none" />
        <circle cx="73" cy="50" r="1.3" fill={g} stroke="none" />
      </g>
      {sparkle(50, 12, 6.5, g)}
      <path d="M38 8 L42 12 M62 8 L58 12" strokeWidth="1.6" />
    </>
  ),
  bottle: ({ g, a }) => (
    <>
      <rect x="42" y="6" width="16" height="8" rx="1.5" fill={g} />
      <path d="M44 14 V30 Q32 38 32 52 V86 Q32 92 38 92 H62 Q68 92 68 86 V52 Q68 38 56 30 V14" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <rect x="36" y="54" width="28" height="22" rx="2" fill={g} fillOpacity=".35" />
      <path d="M42 62 H58 M44 68 H56" strokeWidth="1.4" />
      <circle cx="42" cy="44" r="1.8" fill={g} stroke="none" />
      <circle cx="56" cy="40" r="1.3" fill={g} stroke="none" />
      <circle cx="50" cy="84" r="1.5" fill={g} stroke="none" />
      {sparkle(80, 24, 5, g)}
      {sparkle(20, 40, 3, g)}
    </>
  ),
  ring: ({ g, a }) => (
    <>
      <ellipse cx="50" cy="64" rx="26" ry="24" strokeWidth="4.5" />
      <ellipse cx="50" cy="64" rx="20" ry="18" strokeWidth="1.2" />
      <path d="M36 30 L43 21 H57 L64 30 L50 46 Z" fill={a} fillOpacity=".5" strokeWidth="2.2" />
      <path d="M36 30 H64 M43 21 L50 30 L57 21 M50 30 V46" strokeWidth="1" />
      <path d="M44 44 L48 40 M56 44 L52 40" strokeWidth="1.6" />
      {sparkle(74, 18, 5.5, g)}
      {sparkle(24, 20, 3.5, g)}
      {sparkle(84, 40, 2.8, g)}
    </>
  ),
  sunglasses: ({ g, a }) => (
    <>
      <path d="M42 40 Q50 33 58 40" strokeWidth="2.6" />
      <path d="M8 36 H42 V46 Q42 64 26 64 Q10 64 8 46 Z" fill={a} fillOpacity=".5" strokeWidth="2.6" />
      <path d="M58 36 H92 V46 Q90 64 74 64 Q58 64 58 46 Z" fill={a} fillOpacity=".5" strokeWidth="2.6" />
      <path d="M14 44 L22 40 M64 44 L72 40" stroke="#fff8dc" strokeWidth="2.2" />
      <circle cx="32" cy="54" r="3" fill={g} stroke="none" />
      <circle cx="82" cy="54" r="3" fill={g} stroke="none" />
      <path d="M8 36 L2 32 M92 36 L98 32" strokeWidth="2" />
      <path d="M12 84 Q30 76 48 84 T86 84" strokeWidth="1.6" />
      {sparkle(78, 16, 5.5, g)}
    </>
  ),
  ticket: ({ g, a }) => (
    <>
      <path d="M10 28 H90 V44 Q84 44 84 50 Q84 56 90 56 V72 H10 V56 Q16 56 16 50 Q16 44 10 44 Z" fill={a} fillOpacity=".25" strokeWidth="2.6" />
      <line x1="66" y1="30" x2="66" y2="70" strokeDasharray="2 3" strokeWidth="1.4" />
      <path d="M22 52 L46 44 L40 52 L46 60 Z" fill={g} />
      <path d="M22 38 H42 M24 66 H56 M50 50 H58" strokeWidth="1.4" />
      {[72, 75, 77, 80, 83].map((x) => (
        <line key={x} x1={x} y1="54" x2={x} y2="66" strokeWidth={x % 2 ? 1.2 : 2} />
      ))}
      <path d="M72 38 H84 M72 45 H80" strokeWidth="1.4" />
      {sparkle(82, 16, 4.5, g)}
      {sparkle(16, 84, 3, g)}
    </>
  ),
  skewer: ({ g, a }) => (
    <>
      <g transform="rotate(-30 50 50)">
        <line x1="50" y1="4" x2="50" y2="86" strokeWidth="2" />
        <rect x="40" y="14" width="20" height="13" rx="3" fill={a} fillOpacity=".55" />
        <circle cx="50" cy="38" r="9" fill={g} fillOpacity=".45" />
        <rect x="40" y="49" width="20" height="13" rx="3" fill={a} fillOpacity=".55" />
        <circle cx="50" cy="72" r="8" fill={g} fillOpacity=".45" />
        <rect x="47" y="82" width="6" height="14" rx="2" fill={g} />
      </g>
      <path d="M78 34 Q72 26 78 18 Q84 10 78 2 M88 40 Q82 32 88 24" strokeWidth="1.4" />
      <path d="M14 94 Q18 80 24 87 Q27 76 33 87 Q37 80 40 94 Z" fill={a} fillOpacity=".55" />
    </>
  ),
  lock: ({ g, a }) => (
    <>
      <path d="M32 44 V30 Q32 12 50 12 Q68 12 68 30 V44" strokeWidth="4.5" />
      <rect x="20" y="44" width="60" height="46" rx="8" fill={a} fillOpacity=".3" strokeWidth="2.6" />
      <circle cx="50" cy="62" r="6" fill={g} />
      <path d="M47 66 L45 78 H55 L53 66 Z" fill={g} />
      {[[28, 52], [72, 52], [28, 82], [72, 82]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={g} stroke="none" />
      ))}
      {sparkle(86, 20, 4.5, g)}
      {sparkle(12, 28, 3, g)}
    </>
  ),
  clock: ({ g, a }) => (
    <>
      <path d="M14 30 A14 14 0 0 1 34 12 Z" fill={g} />
      <path d="M86 30 A14 14 0 0 0 66 12 Z" fill={g} />
      <path d="M50 20 V14 M44 14 H56" strokeWidth="2" />
      <circle cx="50" cy="54" r="34" fill={a} fillOpacity=".25" strokeWidth="2.8" />
      <circle cx="50" cy="54" r="28" strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="28" x2="50" y2={i % 3 ? 31 : 33} transform={`rotate(${i * 30} 50 54)`} strokeWidth={i % 3 ? 1.2 : 2} />
      ))}
      <path d="M50 54 V36 M50 54 L62 60" strokeWidth="3" />
      <circle cx="50" cy="54" r="3" fill={g} />
      <path d="M28 84 L20 94 M72 84 L80 94" strokeWidth="3" />
      <path d="M6 48 Q2 54 6 60 M94 48 Q98 54 94 60" strokeWidth="1.4" />
    </>
  ),
  pin: ({ g, a }) => (
    <>
      <ellipse cx="50" cy="90" rx="22" ry="4" strokeWidth="1.4" />
      <path d="M50 90 Q22 60 22 38 Q22 10 50 10 Q78 10 78 38 Q78 60 50 90 Z" fill={a} fillOpacity=".35" strokeWidth="2.8" />
      <circle cx="50" cy="38" r="12" fill={g} />
      <circle cx="50" cy="38" r="5" fill="#0B0E14" stroke="none" />
      {sparkle(86, 20, 5, g)}
      {sparkle(14, 62, 3, g)}
    </>
  ),
};
