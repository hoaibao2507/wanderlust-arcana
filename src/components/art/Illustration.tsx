import { useId, useMemo } from 'react';
import type { Motif, Scene } from '../../game/types';
import { MOTIFS } from './motifs';

/** Small deterministic PRNG so every card always gets the same starfield. */
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const SKY: Record<Scene, [string, string]> = {
  stars: ['#070a12', '#1b2340'],
  mountains: ['#0b1020', '#3a2c45'],
  sea: ['#071018', '#123a4a'],
  forest: ['#070d0c', '#18352d'],
  desert: ['#120c10', '#4a2d22'],
  city: ['#0a0b18', '#2b2347'],
  clouds: ['#0b1020', '#283a5c'],
};

function SceneLayer({ scene, seed }: { scene: Scene; seed: string }) {
  const r = rng(seed);
  const dark = '#05070c';
  switch (scene) {
    case 'mountains':
      return (
        <g>
          <path d="M0 108 L18 82 L30 94 L48 70 L62 88 L78 74 L100 98 V130 H0 Z" fill="#1a1830" />
          <path d="M0 118 L22 98 L40 112 L58 94 L80 112 L100 104 V130 H0 Z" fill={dark} />
        </g>
      );
    case 'sea':
      return (
        <g>
          <rect x="0" y="100" width="100" height="30" fill="#061520" />
          {[104, 110, 117, 124].map((y, i) => (
            <path key={y} d={`M0 ${y} q6 -2.5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0`} fill="none" stroke="#D4AF37" strokeOpacity={0.35 - i * 0.06} strokeWidth=".6" />
          ))}
          <path d="M44 102 h12 M46 107 h8 M48 112 h4" stroke="#F3E5AB" strokeOpacity=".4" strokeWidth=".8" />
        </g>
      );
    case 'forest':
      return (
        <g fill={dark}>
          {Array.from({ length: 9 }, (_, i) => {
            const x = i * 12.5 - 4 + r() * 4;
            const h = 22 + r() * 18;
            return <path key={i} d={`M${x} 130 L${x + 7} ${130 - h} L${x + 14} 130 Z`} fill={i % 2 ? '#0b1713' : dark} />;
          })}
          <rect x="0" y="122" width="100" height="8" />
        </g>
      );
    case 'desert':
      return (
        <g>
          <path d="M0 106 Q30 92 56 104 T100 100 V130 H0 Z" fill="#2a1a18" />
          <path d="M0 118 Q40 104 70 116 T100 114 V130 H0 Z" fill={dark} />
          <path d="M82 112 v-12 m0 4 h-4 v-5 m4 7 h4 v-6" stroke={dark} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'city':
      return (
        <g>
          {Array.from({ length: 10 }, (_, i) => {
            const w = 8 + r() * 6;
            const x = i * 10.5 - 2;
            const h = 14 + r() * 26;
            return (
              <g key={i}>
                <rect x={x} y={130 - h} width={w} height={h} fill={i % 2 ? '#0d0f1d' : dark} />
                {r() > 0.4 && <rect x={x + 2} y={134 - h} width="1.6" height="1.6" fill="#F3E5AB" opacity=".55" />}
                {r() > 0.5 && <rect x={x + 5} y={140 - h} width="1.6" height="1.6" fill="#F3E5AB" opacity=".4" />}
              </g>
            );
          })}
        </g>
      );
    case 'clouds':
      return (
        <g fill="#F3E5AB">
          <path d="M-4 112 q8 -12 20 -6 q6 -10 18 -4 q10 -6 16 4 q12 -2 14 8 Z" opacity=".1" />
          <path d="M44 120 q8 -10 18 -4 q8 -8 18 0 q10 -2 24 6 Z" opacity=".08" />
          <rect x="0" y="118" width="100" height="12" fill="#0b1020" opacity=".9" />
        </g>
      );
    case 'stars':
    default:
      return (
        <g stroke="#F3E5AB" strokeOpacity=".35" strokeWidth=".4" fill="none">
          <path d={`M${10 + r() * 10} ${100 + r() * 8} L${30 + r() * 8} ${108 + r() * 8} L${46 + r() * 8} ${100 + r() * 10} L${64 + r() * 8} ${112 + r() * 8}`} />
          <path d="M0 124 Q50 114 100 124 V130 H0 Z" fill="#05070c" stroke="none" />
        </g>
      );
  }
}

export function Illustration({ motif, scene, accent, seed }: { motif: Motif; scene: Scene; accent: string; seed: string }) {
  const uid = useId().replace(/:/g, '');
  const stars = useMemo(() => {
    const r = rng(seed + scene);
    return Array.from({ length: 34 }, () => ({ x: r() * 140, y: r() * 80, s: r() * 0.8 + 0.25, o: r() * 0.6 + 0.3 }));
  }, [seed, scene]);
  const [top, bottom] = SKY[scene];
  const gold = `url(#${uid}-gold)`;

  return (
    <svg viewBox="0 0 140 100" preserveAspectRatio="xMidYMid slice" className="illustration" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={accent} stopOpacity=".55" />
          <stop offset=".6" stopColor={accent} stopOpacity=".12" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8EFC4" />
          <stop offset=".45" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A47E1B" />
        </linearGradient>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".22" />
          </feComponentTransfer>
        </filter>
        <filter id={`${uid}-glow`}>
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="140" height="100" fill={`url(#${uid}-sky)`} />
      <rect width="140" height="100" fill={accent} opacity=".08" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.s * 0.6} fill="#F8F9FA" opacity={s.o} />
      ))}
      {/* Scenes are authored on a 100×130 canvas; shift + stretch them onto the wide arch. */}
      <g transform="translate(0 -30) scale(1.4 1)">
        <SceneLayer scene={scene} seed={seed} />
      </g>
      <circle cx="70" cy="50" r="40" fill={`url(#${uid}-halo)`} />
      <circle cx="70" cy="50" r="33" fill="none" stroke="#D4AF37" strokeOpacity=".25" strokeWidth=".5" strokeDasharray="1 2.5" />

      <g
        transform="translate(42 21) scale(0.58)"
        fill="none"
        stroke={gold}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${uid}-glow)`}
      >
        {MOTIFS[motif]({ g: gold, a: accent })}
      </g>

      <rect width="140" height="100" filter={`url(#${uid}-grain)`} style={{ mixBlendMode: 'overlay' }} />
    </svg>
  );
}
