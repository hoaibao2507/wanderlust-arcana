import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { sfx, vibrate } from '../../audio/sfx';
import type { Player } from '../../game/types';

/** Countdown hourglass for timed trials. */
export function Timer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const endAt = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft((prev) => {
        if (l !== prev && l > 0 && l <= 5) sfx.tick();
        return l;
      });
      if (l <= 0) {
        setRunning(false);
        sfx.alarm();
        vibrate([200, 100, 200]);
      }
    }, 200);
    return () => clearInterval(id);
  }, [running]);

  const start = () => {
    endAt.current = Date.now() + seconds * 1000;
    setLeft(seconds);
    setRunning(true);
  };

  const pct = left / seconds;
  const R = 22;
  const C = 2 * Math.PI * R;
  return (
    <div className={`widget timer ${left === 0 ? 'done' : ''}`}>
      <svg viewBox="0 0 56 56" width="56" height="56">
        <circle cx="28" cy="28" r={R} stroke="rgba(212,175,55,.2)" strokeWidth="4" fill="none" />
        <circle
          cx="28" cy="28" r={R}
          stroke="#D4AF37" strokeWidth="4" fill="none" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C * (1 - pct)}
          transform="rotate(-90 28 28)"
          style={{ transition: 'stroke-dashoffset .25s linear' }}
        />
        <text x="28" y="33" textAnchor="middle" fontSize="15" fill="#F3E5AB" fontFamily="Cinzel, serif">{left}</text>
      </svg>
      <div className="widget-copy">
        <strong>{left === 0 ? 'Hết giờ!' : running ? 'Đang đếm ngược…' : `Đồng hồ cát ${seconds} giây`}</strong>
        <button className="btn btn-small" onClick={start}>{running ? 'Đếm lại' : left === 0 ? 'Chạy lại' : 'Bắt đầu'}</button>
      </div>
    </div>
  );
}

/** Coin of Fate: Sun (point at someone) or Moon (you drink). */
export function CoinFlip() {
  const [result, setResult] = useState<'sun' | 'moon' | null>(null);
  const [spins, setSpins] = useState(0);
  const flip = () => {
    const r = Math.random() < 0.5 ? 'sun' : 'moon';
    setSpins((s) => s + 1);
    setResult(null);
    sfx.flip();
    setTimeout(() => {
      setResult(r);
      sfx.clink();
      vibrate(40);
    }, 1100);
  };
  return (
    <div className="widget coin-widget">
      <motion.div
        className="coin"
        animate={{ rotateY: spins * 1800 + (result === 'moon' ? 180 : 0) }}
        transition={{ duration: 1.1, ease: [0.2, 0.8, 0.3, 1] }}
      >
        <span className="coin-face sun">☀</span>
        <span className="coin-face moon">☾</span>
      </motion.div>
      <div className="widget-copy">
        <strong>{result === 'sun' ? 'Mặt Trời — bạn chỉ định!' : result === 'moon' ? 'Mặt Trăng — bạn uống!' : 'Tung đồng xu định mệnh'}</strong>
        <button className="btn btn-small" onClick={flip}>{spins ? 'Tung lại' : 'Tung xu'}</button>
      </div>
    </div>
  );
}

/** Cosmic roulette: cycles through players and lands on one at random. */
export function Roulette({ players }: { players: Player[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const target = Math.floor(Math.random() * players.length);
    const total = players.length * 3 + target;
    let step = 0;
    const tick = () => {
      setIdx(step % players.length);
      sfx.tick();
      step++;
      if (step <= total) setTimeout(tick, 40 + (step / total) ** 3 * 260);
      else {
        setSpinning(false);
        sfx.clink();
        vibrate([60, 40, 60]);
      }
    };
    tick();
  };
  return (
    <div className="widget roulette">
      <div className="roulette-names">
        {players.map((p, i) => (
          <span key={p.id} className={`roulette-name ${idx === i ? 'hit' : ''} ${!spinning && idx === i ? 'final' : ''}`}>
            {p.name}
          </span>
        ))}
      </div>
      <button className="btn btn-small" onClick={spin} disabled={spinning}>
        {idx === null ? 'Xoay vòng quay' : spinning ? 'Đang quay…' : 'Quay lại'}
      </button>
    </div>
  );
}

export function PlayerPicker({ players, onPick, selected, label }: { players: Player[]; onPick: (id: string) => void; selected?: string | null; label: string }) {
  return (
    <div className="widget picker">
      <span className="picker-label">{label}</span>
      <div className="chips">
        {players.map((p) => (
          <button
            key={p.id}
            className={`chip ${selected === p.id ? 'on' : ''}`}
            style={{ ['--hue' as string]: p.hue }}
            onClick={() => onPick(p.id)}
          >
            <span className="chip-dot" />
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
}
