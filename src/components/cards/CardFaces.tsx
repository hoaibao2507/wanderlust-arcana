import { memo } from 'react';
import { CARD_NUMERAL, CATEGORY_INFO } from '../../data/cards';
import { parseCardText } from '../../game/text';
import type { CardDef, Intensity } from '../../game/types';
import { CardBackArt } from '../art/CardBackArt';
import { CategoryIcon } from '../art/CategoryIcon';
import { Illustration } from '../art/Illustration';

export function RichText({ text, intensity }: { text: string; intensity: Intensity }) {
  return (
    <>
      {parseCardText(text, intensity).map((p, i) =>
        p.bold ? <strong key={i}>{p.text}</strong> : p.sip ? <b key={i} className="sip">{p.text}</b> : <span key={i}>{p.text}</span>,
      )}
    </>
  );
}

export const CardBack = memo(function CardBack({ showFoil = true }: { showFoil?: boolean }) {
  return (
    <div className="card-face card-back">
      <CardBackArt />
      {showFoil && <div className="foil" />}
    </div>
  );
});

export const CardFront = memo(function CardFront({ card, intensity, showFoil = true }: { card: CardDef; intensity: Intensity; showFoil?: boolean }) {
  const info = CATEGORY_INFO[card.category];
  const accent = info.color;
  const len = card.text.length;
  const density = len > 175 ? 'dense' : len > 130 ? 'medium' : 'airy';

  return (
    <div className={`card-face card-front cat-${card.category.toLowerCase()}`} style={{ ['--accent' as string]: accent }}>
      <div className="cf-border" />
      <header className="cf-header">
        <CategoryIcon category={card.category} color={accent} />
        <span className="cf-numeral">{CARD_NUMERAL[card.id]}</span>
        <CategoryIcon category={card.category} color={accent} />
      </header>

      <div className="cf-arch">
        <Illustration motif={card.motif} scene={card.scene} accent={accent} seed={card.id} />
      </div>

      <div className="cf-banner">
        <h3 className="cf-title">{card.name}</h3>
      </div>

      <div className={`cf-lore ${density}`}>
        <p className="cf-text">
          <RichText text={card.text} intensity={intensity} />
        </p>
        <p className="cf-flavor">“{card.flavor}”</p>
      </div>

      <footer className="cf-footer">
        <span className="dot">✦</span>
        <span>{info.label}</span>
        <span className="dot">✦</span>
      </footer>
      {showFoil && <div className="foil foil-front" />}
    </div>
  );
});
