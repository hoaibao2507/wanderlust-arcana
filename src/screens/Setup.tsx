import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { sfx } from '../audio/sfx';
import { deckSizeFor, useGame } from '../game/store';
import { INTENSITY_INFO } from '../game/text';
import type { Intensity, Vibe } from '../game/types';

const LAST_NAMES_KEY = 'wanderlust-arcana-last-names';

const VIBES: { id: Vibe; title: string; desc: string; glyph: string }[] = [
  { id: 'CHILL', title: 'Chill & Trò chuyện', desc: 'Quán cafe, homestay, tâm sự đêm khuya', glyph: '☾' },
  { id: 'PARTY', title: 'Sôi động & Tiệc tùng', desc: 'Bàn nhậu, BBQ, đốt lửa trại', glyph: '✦' },
  { id: 'OUTDOOR', title: 'Khám phá & Vận động', desc: 'Bãi biển, công viên, trên xe khách', glyph: '☀' },
];

function loadNames(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(LAST_NAMES_KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, 15) : [];
  } catch {
    return [];
  }
}

export function Setup() {
  const startGame = useGame((s) => s.startGame);
  const goTo = useGame((s) => s.goTo);
  const [names, setNames] = useState<string[]>(loadNames);
  const [draft, setDraft] = useState('');
  const [vibes, setVibes] = useState<Vibe[]>(['CHILL', 'PARTY', 'OUTDOOR']);
  const [intensity, setIntensity] = useState<Intensity>('FUN');
  const inputRef = useRef<HTMLInputElement>(null);

  const add = () => {
    const n = draft.trim().slice(0, 18);
    if (!n || names.length >= 15) return;
    const unique = names.includes(n) ? `${n} ${names.filter((x) => x.startsWith(n)).length + 1}` : n;
    setNames([...names, unique]);
    setDraft('');
    sfx.tap();
    inputRef.current?.focus();
  };

  const toggleVibe = (v: Vibe) => {
    sfx.tap();
    setVibes((cur) => (cur.includes(v) ? (cur.length > 1 ? cur.filter((x) => x !== v) : cur) : [...cur, v]));
  };

  const canStart = names.length >= 2 && vibes.length > 0;
  const start = () => {
    if (!canStart) return;
    localStorage.setItem(LAST_NAMES_KEY, JSON.stringify(names));
    sfx.equip();
    startGame(names, vibes, intensity);
  };

  return (
    <div className="screen setup">
      <header className="setup-head">
        <button className="icon-btn" onClick={() => goTo('landing')} aria-label="Quay lại">
          ‹
        </button>
        <div>
          <p className="eyebrow">Chuẩn bị hành trang</p>
          <h2 className="h2">Lập đoàn lữ hành</h2>
        </div>
      </header>

      <section className="panel">
        <div className="panel-title">
          <span>Thành viên</span>
          <span className="muted">{names.length}/15</span>
        </div>
        <form
          className="name-input"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={names.length < 2 ? 'Nhập tên lữ khách…' : 'Thêm người nữa?'}
            maxLength={18}
            enterKeyHint="done"
            autoComplete="off"
          />
          <button type="submit" className="btn btn-small" disabled={!draft.trim() || names.length >= 15}>
            Thêm
          </button>
        </form>
        <div className="chips">
          <AnimatePresence initial={false}>
            {names.map((n, i) => (
              <motion.button
                layout
                key={n}
                className="chip"
                style={{ ['--hue' as string]: (i * 47 + 200) % 360 }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                onClick={() => setNames(names.filter((x) => x !== n))}
                aria-label={`Xóa ${n}`}
              >
                <span className="chip-dot" />
                {n}
                <span className="chip-x">×</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {names.length === 0 && <p className="muted small">Cần ít nhất 2 người để mở bộ bài.</p>}
        </div>
      </section>

      <section className="panel">
        <div className="panel-title">
          <span>Bối cảnh chuyến đi</span>
          <span className="muted">{deckSizeFor(vibes)} lá</span>
        </div>
        <div className="vibe-grid">
          {VIBES.map((v) => (
            <button key={v.id} className={`vibe ${vibes.includes(v.id) ? 'on' : ''}`} onClick={() => toggleVibe(v.id)} aria-pressed={vibes.includes(v.id)}>
              <span className="vibe-glyph">{v.glyph}</span>
              <span className="vibe-title">{v.title}</span>
              <span className="vibe-desc">{v.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-title">
          <span>Mức độ “Đô”</span>
        </div>
        <div className="segmented">
          {(Object.keys(INTENSITY_INFO) as Intensity[]).map((k) => (
            <button key={k} className={intensity === k ? 'on' : ''} onClick={() => { sfx.tap(); setIntensity(k); }} aria-pressed={intensity === k}>
              {INTENSITY_INFO[k].label}
            </button>
          ))}
        </div>
        <p className="muted small center">{INTENSITY_INFO[intensity].hint}</p>
      </section>

      <div className="setup-footer">
        <button className="btn btn-primary btn-glow wide" disabled={!canStart} onClick={start}>
          Xào bài & khởi hành
        </button>
      </div>
    </div>
  );
}
