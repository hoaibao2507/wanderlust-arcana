import { memo } from 'react';

/**
 * Celestial-tarot card back: double gilt border, Art Nouveau corners, interlocking
 * Sun & Moon at the centre ringed by 12 constellations, moon phases, sacred geometry
 * and a stylised travel compass. Perfectly symmetrical.
 */
const CX = 125;
const CY = 175;

const corner = (
  <g>
    <path d="M18 70 Q18 18 70 18" />
    <path d="M24 58 Q26 26 58 24" strokeWidth=".8" />
    <path d="M18 70 Q30 60 30 46 Q30 34 42 30 Q56 30 58 18" strokeWidth=".9" />
    <path d="M30 46 Q22 40 26 32 Q34 30 36 38" strokeWidth=".8" />
    <circle cx="27" cy="27" r="3.2" fill="url(#cb-gold)" stroke="none" />
    <path d="M40 18 Q44 12 50 14 M18 40 Q12 44 14 50" strokeWidth=".8" />
  </g>
);

// Twelve tiny constellations (dots + joins) around the central medallion.
const CONSTELLATIONS: [number, number][][] = [
  [[0, 0], [4, -3], [8, -1], [11, 3]],
  [[0, 0], [3, 4], [7, 3], [9, 7]],
  [[0, 0], [5, 1], [6, 5], [2, 6]],
  [[0, 0], [3, -4], [6, 0], [9, -3]],
  [[0, 0], [2, 4], [6, 5], [10, 2]],
  [[0, 0], [4, 2], [4, 6], [8, 8]],
  [[0, 0], [5, -2], [9, 1], [7, 5]],
  [[0, 0], [3, 3], [7, 1], [10, 4]],
  [[0, 0], [2, -4], [6, -3], [8, 1]],
  [[0, 0], [4, 4], [8, 4], [10, 0]],
  [[0, 0], [3, -2], [5, 2], [9, 3]],
  [[0, 0], [4, 1], [7, -2], [10, 1]],
];

function MoonPhases({ y }: { y: number }) {
  const xs = [85, 105, 125, 145, 165];
  return (
    <g>
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="6" strokeWidth=".8" />
          {i === 0 && <path d={`M${x} ${y - 6} A6 6 0 0 0 ${x} ${y + 6} A3 6 0 0 1 ${x} ${y - 6} Z`} fill="url(#cb-gold)" stroke="none" />}
          {i === 1 && <path d={`M${x} ${y - 6} A6 6 0 0 0 ${x} ${y + 6} Z`} fill="url(#cb-gold)" stroke="none" />}
          {i === 2 && <circle cx={x} cy={y} r="6" fill="url(#cb-gold)" stroke="none" />}
          {i === 3 && <path d={`M${x} ${y - 6} A6 6 0 0 1 ${x} ${y + 6} Z`} fill="url(#cb-gold)" stroke="none" />}
          {i === 4 && <path d={`M${x} ${y - 6} A6 6 0 0 1 ${x} ${y + 6} A3 6 0 0 0 ${x} ${y - 6} Z`} fill="url(#cb-gold)" stroke="none" />}
        </g>
      ))}
      <line x1="40" y1={y} x2="72" y2={y} strokeWidth=".6" />
      <line x1="178" y1={y} x2="210" y2={y} strokeWidth=".6" />
      <circle cx="38" cy={y} r="1.6" fill="url(#cb-gold)" stroke="none" />
      <circle cx="212" cy={y} r="1.6" fill="url(#cb-gold)" stroke="none" />
    </g>
  );
}

export const CardBackArt = memo(function CardBackArt() {
  return (
    <svg viewBox="0 0 250 350" className="card-back-art" aria-hidden="true">
      <rect width="250" height="350" rx="16" fill="url(#cb-bg)" />
      <rect x="14" y="14" width="222" height="322" rx="10" fill="url(#cb-dots)" />

      <g fill="none" stroke="url(#cb-gold)" strokeWidth="1.3" strokeLinecap="round">
        {/* Double gilt frame */}
        <rect x="8" y="8" width="234" height="334" rx="13" strokeWidth="1.8" />
        <rect x="14" y="14" width="222" height="322" rx="10" strokeWidth=".7" />

        {/* Art Nouveau corners — mirrored for perfect symmetry */}
        {corner}
        <g transform="translate(250 0) scale(-1 1)">{corner}</g>
        <g transform="translate(0 350) scale(1 -1)">{corner}</g>
        <g transform="translate(250 350) scale(-1 -1)">{corner}</g>

        {/* Compass axis with diamonds */}
        <line x1={CX} y1="26" x2={CX} y2="324" strokeWidth=".6" strokeDasharray="1 3" />
        <line x1="26" y1={CY} x2="224" y2={CY} strokeWidth=".6" strokeDasharray="1 3" />
        {[[CX, 30], [CX, 320], [30, CY], [220, CY]].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y - 5} L${x + 3} ${y} L${x} ${y + 5} L${x - 3} ${y} Z`} fill="url(#cb-gold)" stroke="none" />
        ))}

        <MoonPhases y={56} />
        <MoonPhases y={294} />

        {/* Rays — 8-point star of sacred geometry */}
        <g opacity=".55">
          {Array.from({ length: 32 }, (_, i) => (
            <line
              key={i}
              x1={CX} y1={CY - 96} x2={CX} y2={CY - (i % 4 === 0 ? 120 : i % 2 === 0 ? 108 : 102)}
              transform={`rotate(${i * 11.25} ${CX} ${CY})`}
              strokeWidth={i % 4 === 0 ? 1.2 : 0.5}
            />
          ))}
        </g>
        <path
          d={`M${CX} ${CY - 92} L${CX + 14} ${CY - 14} L${CX + 92} ${CY} L${CX + 14} ${CY + 14} L${CX} ${CY + 92} L${CX - 14} ${CY + 14} L${CX - 92} ${CY} L${CX - 14} ${CY - 14} Z`}
          strokeWidth=".8"
        />
        <path
          d={`M${CX} ${CY - 80} L${CX + 12} ${CY - 12} L${CX + 80} ${CY} L${CX + 12} ${CY + 12} L${CX} ${CY + 80} L${CX - 12} ${CY + 12} L${CX - 80} ${CY} L${CX - 12} ${CY - 12} Z`}
          transform={`rotate(45 ${CX} ${CY})`}
          strokeWidth=".6"
        />

        {/* Constellation ring */}
        <circle cx={CX} cy={CY} r="88" strokeWidth=".6" strokeDasharray="2 3" />
        <circle cx={CX} cy={CY} r="70" strokeWidth="1.2" />
        <circle cx={CX} cy={CY} r="66" strokeWidth=".5" />
        {CONSTELLATIONS.map((pts, i) => {
          const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const ox = CX + Math.cos(ang) * 79 - 5;
          const oy = CY + Math.sin(ang) * 79 - 2;
          return (
            <g key={i} transform={`translate(${ox} ${oy})`}>
              <polyline points={pts.map(([x, y]) => `${x},${y}`).join(' ')} strokeWidth=".45" opacity=".8" />
              {pts.map(([x, y], k) => (
                <circle key={k} cx={x} cy={y} r={k === 0 ? 1.3 : 0.9} fill="url(#cb-gold)" stroke="none" />
              ))}
            </g>
          );
        })}

        {/* Hexagram */}
        <path d={`M${CX} ${CY - 58} L${CX + 50.2} ${CY + 29} L${CX - 50.2} ${CY + 29} Z`} strokeWidth=".6" opacity=".7" />
        <path d={`M${CX} ${CY + 58} L${CX + 50.2} ${CY - 29} L${CX - 50.2} ${CY - 29} Z`} strokeWidth=".6" opacity=".7" />

        {/* Sun */}
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`M${CX - 8} ${CY - 30} L${CX - 8} ${CY - (i % 2 ? 40 : 48)} L${CX - 5} ${CY - 30}`}
            transform={`rotate(${i * 22.5} ${CX - 8} ${CY})`}
            fill="url(#cb-gold)"
            stroke="none"
          />
        ))}
        <circle cx={CX - 8} cy={CY} r="26" fill="url(#cb-gold)" stroke="none" />
        <circle cx={CX - 8} cy={CY} r="20" stroke="#0B0E14" strokeWidth=".8" opacity=".5" />
        {/* Moon interlocking with the sun */}
        <circle cx={CX + 10} cy={CY - 4} r="25" fill="#121829" stroke="none" />
        <path
          d={`M${CX + 20} ${CY - 30} A28 28 0 1 1 ${CX - 6} ${CY + 22} A24 24 0 1 0 ${CX + 20} ${CY - 30} Z`}
          fill="url(#cb-gold)"
          stroke="none"
        />
        <circle cx={CX + 14} cy={CY + 8} r="2" fill="url(#cb-gold)" stroke="none" />
        <circle cx={CX + 4} cy={CY - 10} r="1.4" fill="url(#cb-gold)" stroke="none" />

        {/* 8-point stars between frame and medallion */}
        {[[CX, 96], [CX, 254]].map(([x, y]) => (
          <path
            key={y}
            d={`M${x} ${y - 7} L${x + 1.6} ${y - 1.6} L${x + 7} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 7} L${x - 1.6} ${y + 1.6} L${x - 7} ${y} L${x - 1.6} ${y - 1.6} Z`}
            fill="url(#cb-gold)"
            stroke="none"
          />
        ))}
      </g>
    </svg>
  );
});
