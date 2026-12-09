import { useMemo, useState } from 'react';
import { CardFront } from '../components/cards/CardFaces';
import { ALL_CARDS, CATEGORY_INFO } from '../data/cards';
import { useGame } from '../game/store';
import type { Category } from '../game/types';

const TABS: (Category | 'ALL')[] = ['ALL', 'TRIAL', 'TRUTH', 'CHALICE', 'COSMOS', 'SHIELD', 'ARTIFACT'];

/** Browse every card in the deck. */
export function Gallery() {
  const goTo = useGame((s) => s.goTo);
  const intensity = useGame((s) => s.intensity);
  const [tab, setTab] = useState<Category | 'ALL'>('ALL');
  const cards = useMemo(() => (tab === 'ALL' ? ALL_CARDS : ALL_CARDS.filter((c) => c.category === tab)), [tab]);
  const counts = useMemo(
    () =>
      TABS.reduce(
        (acc, t) => {
          acc[t] = t === 'ALL' ? ALL_CARDS.length : ALL_CARDS.filter((c) => c.category === t).length;
          return acc;
        },
        {} as Record<Category | 'ALL', number>,
      ),
    [],
  );

  return (
    <div className="screen gallery">
      <header className="setup-head">
        <button className="icon-btn" onClick={() => goTo('landing')} aria-label="Quay lại">
          ‹
        </button>
        <div>
          <p className="eyebrow">Bộ sưu tập</p>
          <h2 className="h2">Xem bộ bài</h2>
        </div>
      </header>
      <div className="gallery-tabs">
        {TABS.map((t) => (
          <button key={t} className={`chip ${tab === t ? 'on' : ''}`} style={{ ['--hue' as string]: 45 }} onClick={() => setTab(t)}>
            {t === 'ALL' ? `Tất cả · ${counts.ALL}` : `${CATEGORY_INFO[t].label} · ${counts[t]}`}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {cards.map((c) => (
          <div key={c.id} className="gallery-card">
            <CardFront card={c} intensity={intensity} showFoil={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
