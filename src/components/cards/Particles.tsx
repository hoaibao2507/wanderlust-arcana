import { motion } from 'framer-motion';
import { useMemo } from 'react';

/** A one-shot burst of starlight dust, emitted when a card flips past 90°. */
export function StarBurst({ color = '#F3E5AB', count = 18 }: { color?: string; count?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 110 + Math.random() * 120;
        return {
          x: Math.cos(ang) * dist,
          y: Math.sin(ang) * dist,
          size: 2 + Math.random() * 4,
          delay: Math.random() * 0.12,
          star: i % 4 === 0,
        };
      }),
    [count],
  );
  return (
    <div className="burst" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className={b.star ? 'burst-star' : 'burst-dot'}
          style={{ width: b.size * (b.star ? 3 : 1), height: b.size * (b.star ? 3 : 1), background: b.star ? undefined : color, color }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: b.x, y: b.y, opacity: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: b.delay, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}
