import { CATEGORY_INFO } from '../../data/cards';
import type { CardDef } from '../../game/types';
import { MOTIFS } from '../art/motifs';

/** Tiny gilt emblem of a card's motif — used for inventory slots. */
export function MotifGlyph({ card, size = 26 }: { card: CardDef; size?: number }) {
  const accent = CATEGORY_INFO[card.category].color;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <g fill="none" stroke="#D4AF37" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {MOTIFS[card.motif]({ g: '#D4AF37', a: accent })}
      </g>
    </svg>
  );
}

export function MiniCard({ card, onClick, label }: { card: CardDef; onClick?: () => void; label?: string }) {
  return (
    <button className={`mini-card cat-${card.category.toLowerCase()}`} onClick={onClick} aria-label={label ?? card.name} title={card.name}>
      <MotifGlyph card={card} />
      <span className="mini-name">{card.name}</span>
    </button>
  );
}
