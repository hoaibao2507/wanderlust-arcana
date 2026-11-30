import type { Category } from '../../game/types';

/** Small header glyphs: lightning (trial), goblet (chalice), shield, sparkle (artifact), planet (cosmos). */
export function CategoryIcon({ category, size = 18, color = 'currentColor' }: { category: Category; size?: number; color?: string }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (category) {
    case 'TRIAL':
      return (
        <svg {...common}>
          <path d="M13 2 L5 13 H11 L10 22 L19 10 H13 Z" fill={color} fillOpacity=".25" />
        </svg>
      );
    case 'CHALICE':
      return (
        <svg {...common}>
          <path d="M6 3 H18 Q18 12 12 13 Q6 12 6 3 Z" fill={color} fillOpacity=".25" />
          <path d="M12 13 V19 M8 21 H16" />
        </svg>
      );
    case 'SHIELD':
      return (
        <svg {...common}>
          <path d="M12 2 L20 5 V11 Q20 18 12 22 Q4 18 4 11 V5 Z" fill={color} fillOpacity=".25" />
        </svg>
      );
    case 'ARTIFACT':
      return (
        <svg {...common}>
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill={color} fillOpacity=".25" />
        </svg>
      );
    case 'COSMOS':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="5" fill={color} fillOpacity=".25" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-25 12 12)" />
        </svg>
      );
  }
}
