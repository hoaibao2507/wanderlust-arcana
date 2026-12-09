import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { primeAudio, sfx } from '../../audio/sfx';
import { CardBack } from '../../components/cards/CardFaces';
import { MiniCard } from '../../components/ui/MiniCard';
import { CARD_MAP } from '../../data/cards';
import { currentPlayer, useGame } from '../../game/store';
import { useWakeLock } from '../../hooks/useWakeLock';
import { Reveal } from './Reveal';
import { AllInventorySheet, ItemSheet, RulesSheet, SettingsSheet } from './Sheets';

export function Game() {
  const players = useGame((s) => s.players);
  const me = useGame(currentPlayer);
  const drawn = useGame((s) => s.drawn);
  const deckLeft = useGame((s) => s.deck.length);
  const deckTotal = useGame((s) => s.deckTotal);
  const cycles = useGame((s) => s.cycles);
  const turnCount = useGame((s) => s.turnCount);
  const direction = useGame((s) => s.direction);
  const effects = useGame((s) => s.effects);
  const cup = useGame((s) => s.cup);
  const sound = useGame((s) => s.sound);
  const draw = useGame((s) => s.draw);
  const removeEffect = useGame((s) => s.removeEffect);
  const toggleSound = useGame((s) => s.toggleSound);

  const deckRef = useRef<HTMLButtonElement>(null);
  const invRef = useRef<HTMLDivElement>(null);
  const [fromRect, setFromRect] = useState<DOMRect | null>(null);
  const [sheet, setSheet] = useState<'settings' | 'rules' | 'inventory' | null>(null);
  const [itemTarget, setItemTarget] = useState<{ ownerId: string; uid: string } | null>(null);

  useWakeLock(true);

  const round = Math.floor(turnCount / Math.max(1, players.length)) + 1;

  const onDrawRef = useRef<() => void>(() => {});
  onDrawRef.current = () => {
    if (drawn) return;
    primeAudio();
    setFromRect(deckRef.current?.getBoundingClientRect() ?? null);
    draw();
  };
  const onDraw = () => onDrawRef.current();

  // Keyboard: space / enter draws.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === ' ' || e.key === 'Enter') && !drawn && !sheet && !itemTarget && document.activeElement === document.body) {
        e.preventDefault();
        onDrawRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawn, sheet, itemTarget]);

  if (!me) return null;
  const turnsLeft = (until: number) => Math.max(1, Math.ceil((until - turnCount) / players.length));

  return (
    <div className="screen game">
      <header className="topbar">
        <button className="icon-btn" onClick={() => setSheet('settings')} aria-label="Cài đặt nhanh">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <div className="topbar-mid">
          <span className="cinzel">Vòng {round}</span>
          <span className="sep">✦</span>
          <span>{deckLeft}/{deckTotal} lá{cycles ? ` · lần xào ${cycles + 1}` : ''}</span>
        </div>
        <div className="topbar-right">
          <button className="icon-btn" onClick={toggleSound} aria-label={sound ? 'Tắt âm thanh' : 'Bật âm thanh'}>
            {sound ? '♪' : <s>♪</s>}
          </button>
          <button className="icon-btn" onClick={() => setSheet('rules')} aria-label="Xem luật">
            ?
          </button>
        </div>
      </header>

      <nav className="player-strip" aria-label="Người chơi">
        {players.map((p) => (
          <button
            key={p.id}
            className={`pchip ${p.id === me.id ? 'active' : ''}`}
            style={{ ['--hue' as string]: p.hue }}
            onClick={() => setSheet('inventory')}
          >
            <span className="chip-dot" />
            {p.name}
            {p.inventory.length > 0 && <span className="badge">{p.inventory.length}</span>}
          </button>
        ))}
      </nav>

      <section className="turn">
        <p className="eyebrow">
          Lượt của <span className="dir" title="Chiều chơi">{direction === 1 ? '↻' : '↺'}</span>
        </p>
        <AnimatePresence mode="wait">
          <motion.h2
            key={me.id + turnCount}
            className="turn-name"
            style={{ ['--hue' as string]: me.hue }}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {me.name}
          </motion.h2>
        </AnimatePresence>

        <div className="inventory" ref={invRef}>
          <span className="inventory-label">Túi đồ</span>
          <div className="inventory-slots">
            <AnimatePresence initial={false}>
              {me.inventory.map((it) => (
                <motion.div key={it.uid} layout initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}>
                  <MiniCard card={CARD_MAP[it.cardId]} onClick={() => setItemTarget({ ownerId: me.id, uid: it.uid })} />
                </motion.div>
              ))}
            </AnimatePresence>
            {me.inventory.length === 0 && <span className="inventory-empty">Trống — rút được lá Miễn Phạt / Đặc Quyền sẽ cất ở đây</span>}
          </div>
          <button className="inventory-all" onClick={() => setSheet('inventory')} aria-label="Túi đồ cả bàn">
            ⋯
          </button>
        </div>
      </section>

      {(effects.length > 0 || cup > 0) && (
        <section className="effects" aria-label="Hiệu ứng đang hoạt động">
          {cup > 0 && (
            <div className="effect cup">
              <span className="effect-title">Ly Chung</span>
              <span className="pips">
                {[1, 2, 3, 4].map((n) => (
                  <i key={n} className={n <= cup ? 'on' : ''} />
                ))}
              </span>
              <span className="effect-text">Lá Ly Phạt thứ 4 phải uống cạn</span>
            </div>
          )}
          {effects.map((e) => (
            <div key={e.id} className={`effect ${e.kind}`}>
              <span className="effect-title">{e.title}</span>
              <span className="effect-text">{e.text}</span>
              <span className="effect-left">còn {turnsLeft(e.untilTurn)} vòng</span>
              <button className="effect-x" onClick={() => removeEffect(e.id)} aria-label="Gỡ hiệu ứng">
                ×
              </button>
            </div>
          ))}
        </section>
      )}

      <section className="table">
        <button ref={deckRef} className="deck" onClick={onDraw} disabled={!!drawn} aria-label="Rút một lá bài">
          {[3, 2, 1].map((k) => (
            <div key={k} className="deck-layer" style={{ transform: `translate3d(${k * 2.5}px, ${k * 3}px, 0) rotate(${(k - 2) * 1.6}deg)` }}>
              <div className="deck-edge" />
            </div>
          ))}
          <motion.div className="deck-top" whileTap={{ scale: 0.96, y: 4 }} transition={{ duration: 0.12 }}>
            <CardBack />
          </motion.div>
        </button>
        <p className="deck-hint">{drawn ? ' ' : 'Chạm vào bộ bài để rút'}</p>
      </section>

      <AnimatePresence>
        {drawn && (
          <Reveal
            key={drawn.instance + turnCount}
            drawn={drawn}
            fromRect={fromRect}
            getInventoryRect={() => invRef.current?.getBoundingClientRect() ?? null}
            onOpenInventory={() => setSheet('inventory')}
          />
        )}
      </AnimatePresence>

      <SettingsSheet open={sheet === 'settings'} onClose={() => setSheet(null)} />
      <RulesSheet open={sheet === 'rules'} onClose={() => setSheet(null)} />
      <AllInventorySheet
        open={sheet === 'inventory'}
        onClose={() => setSheet(null)}
        onUse={(ownerId, uid) => {
          setSheet(null);
          sfx.tap();
          setItemTarget({ ownerId, uid });
        }}
      />
      <ItemSheet target={itemTarget} onClose={() => setItemTarget(null)} />
    </div>
  );
}
