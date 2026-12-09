import { AnimatePresence, motion, useAnimate } from 'framer-motion';
import { useLayoutEffect, useState } from 'react';
import { sfx, vibrate } from '../../audio/sfx';
import { Card3D } from '../../components/cards/Card3D';
import { StarBurst } from '../../components/cards/Particles';
import { toast } from '../../components/ui/Toasts';
import { CoinFlip, PlayerPicker, Roulette, Timer } from '../../components/ui/Widgets';
import { CARD_MAP, CATEGORY_INFO, isEquippable } from '../../data/cards';
import { currentPlayer, useGame, type Outcome } from '../../game/store';
import { cupsText } from '../../game/text';
import type { DrawnCard } from '../../game/types';

interface Props {
  drawn: DrawnCard;
  /** Where the card starts its flight (the deck), if it was just drawn. */
  fromRect: DOMRect | null;
  /** Where equippable cards fly to (the inventory bar). */
  getInventoryRect: () => DOMRect | null;
  onOpenInventory: () => void;
}

const center = (r: DOMRect) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

export function Reveal({ drawn, fromRect, getInventoryRect, onOpenInventory }: Props) {
  const intensity = useGame((s) => s.intensity);
  const players = useGame((s) => s.players);
  // Snapshot: the turn advances on resolve while this overlay is still fading out.
  const [me] = useState(() => currentPlayer(useGame.getState()));
  const resolve = useGame((s) => s.resolve);
  const addBond = useGame((s) => s.addBond);
  const addRule = useGame((s) => s.addRule);
  const card = CARD_MAP[drawn.cardId];
  const info = CATEGORY_INFO[card.category];

  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [flipped, setFlipped] = useState(!fromRect);
  const [showActions, setShowActions] = useState(!fromRect);
  const [burst, setBurst] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [partner, setPartner] = useState<string | null>(null);

  // Flight from the deck to the centre along a curved path.
  useLayoutEffect(() => {
    if (!fromRect || !scope.current) return;
    const slot = scope.current.getBoundingClientRect();
    const a = center(fromRect);
    const b = center(slot);
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const s = fromRect.width / slot.width;
    scope.current.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
    sfx.draw();
    vibrate(15);
    animate(
      scope.current,
      { x: [dx, dx * 0.35 + 56, 0], y: [dy, dy * 0.4, 0], scale: [s, 0.94, 1], rotate: [0, 8, 0] },
      { duration: 0.45, ease: [0.22, 1, 0.36, 1], times: [0, 0.55, 1] },
    ).then(() => setFlipped(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onReveal = () => {
    setBurst((b) => b + 1);
    sfx.flip();
    vibrate(25);
    if (card.category === 'CHALICE') setTimeout(() => sfx.clink(), 350);
    if (card.category === 'COSMOS') setTimeout(() => sfx.cosmic(), 250);
    if (isEquippable(card)) setTimeout(() => sfx.equip(), 300);
  };

  const finish = async (outcome: Outcome) => {
    if (leaving) return;
    setLeaving(true);
    sfx.tap();
    if (card.effect?.kind === 'rule' && (outcome === 'done' || outcome === 'ok')) {
      addRule(card.name, card.effect.rule, card.effect.rounds);
    }
    if (card.effect?.kind === 'bond' && partner) {
      addBond(partner, card.effect.rounds);
    }
    const el = scope.current;
    if (outcome === 'equip') {
      const inv = getInventoryRect();
      const slot = el.getBoundingClientRect();
      const t = inv ? center(inv) : { x: window.innerWidth / 2, y: 60 };
      const b = center(slot);
      await animate(el, { x: t.x - b.x, y: t.y - b.y, scale: 0.1, rotate: 25, opacity: 0.3 }, { duration: 0.4, ease: [0.65, 0, 0.35, 1] });
      sfx.equip();
      toast(`${me.name} nhận “${card.name}” vào túi đồ!`, 'emerald');
    } else {
      await animate(el, { x: window.innerWidth * 0.7, y: -80, rotate: 24, opacity: 0 }, { duration: 0.3, ease: [0.55, 0, 1, 0.45] });
    }
    resolve(outcome);
  };

  const penalty = cupsText(card.penalty ?? 1, intensity);
  const others = players.filter((p) => p.id !== me.id);

  return (
    <motion.div className="reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.18 } }} transition={{ duration: 0.2 }}>
      <div className="reveal-backdrop" style={{ ['--accent' as string]: info.color }} />
      <div className="reveal-stage">
        <div className="reveal-slot">
          <div ref={scope} className="reveal-card">
            <Card3D card={card} intensity={intensity} flipped={flipped} onReveal={onReveal} onFlipDone={() => setShowActions(true)} />
          </div>
          {burst > 0 && <StarBurst key={burst} color={info.color} />}
        </div>

        <AnimatePresence>
          {showActions && !leaving && (
            <motion.div
              className="reveal-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="reveal-for">
                Lá bài của <strong>{me.name}</strong> · <span style={{ color: info.color }}>{info.label}</span>
              </div>

              {drawn.cupOverflow && (
                <div className="notice notice-amber">🏆 Ly Chung đã đầy! <strong>{me.name}</strong> phải uống cạn Ly Chung.</div>
              )}
              {!drawn.cupOverflow && card.category === 'CHALICE' && (drawn.cupLevel ?? 0) > 0 && (
                <div className="notice notice-amber">Ly Chung đang ở mức {drawn.cupLevel}/4 — rót thêm một chút vào ly nhé.</div>
              )}
              {card.effect?.kind === 'reverse' && <div className="notice notice-violet">↺ Chiều vòng chơi đã đảo ngược!</div>}

              {card.effect?.kind === 'timer' && <Timer seconds={card.effect.seconds} />}
              {card.effect?.kind === 'coin' && <CoinFlip />}
              {card.effect?.kind === 'roulette' && <Roulette players={players} />}
              {card.effect?.kind === 'bond' && (
                <PlayerPicker players={others} selected={partner} onPick={setPartner} label="Chọn Bạn Đồng Hành:" />
              )}

              <div className="action-row">
                {(card.category === 'TRIAL' || card.category === 'TRUTH') && (
                  <>
                    <button className="btn btn-ghost" onClick={() => finish('refused')}>
                      Chịu phạt · {penalty}
                    </button>
                    <button className="btn btn-primary" onClick={() => finish('done')}>
                      {card.category === 'TRUTH' ? 'Đã nói thật ✓' : 'Hoàn thành ✓'}
                    </button>
                  </>
                )}
                {card.category === 'CHALICE' && (
                  <button className="btn btn-primary wide" onClick={() => finish('ok')} disabled={card.effect?.kind === 'bond' && !partner}>
                    {card.effect?.kind === 'bond' && !partner ? 'Chọn một người trước' : 'Cạn ly — Tiếp tục'}
                  </button>
                )}
                {card.category === 'COSMOS' && (
                  <>
                    <button className="btn btn-ghost" onClick={onOpenInventory}>
                      Hủy kèo?
                    </button>
                    <button className="btn btn-primary" onClick={() => finish('ok')}>
                      Chơi xong — Tiếp tục
                    </button>
                  </>
                )}
                {isEquippable(card) && (
                  <button className="btn btn-emerald wide" onClick={() => finish('equip')}>
                    Cất vào túi đồ ✦
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
