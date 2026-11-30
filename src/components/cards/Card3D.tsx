import { animate, motion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { CardDef, Intensity } from '../../game/types';
import { pointerTiltHandlers } from '../../hooks/useDeviceTilt';
import { CardBack, CardFront } from './CardFaces';

interface Props {
  card: CardDef;
  intensity: Intensity;
  flipped: boolean;
  /** Fires once when the flip passes 90° — the moment the face is revealed. */
  onReveal?: () => void;
  onFlipDone?: () => void;
}

/** A playing card that flips on the Y axis with real 3D perspective and tilts with pointer / gyroscope. */
export function Card3D({ card, intensity, flipped, onReveal, onFlipDone }: Props) {
  const rotateY = useMotionValue(flipped ? 180 : 0);
  const revealed = useRef(flipped);

  useMotionValueEvent(rotateY, 'change', (v) => {
    if (!revealed.current && v >= 90) {
      revealed.current = true;
      onReveal?.();
    }
  });

  useEffect(() => {
    const target = flipped ? 180 : 0;
    if (rotateY.get() === target) return;
    const ctl = animate(rotateY, target, {
      duration: 0.9,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => onFlipDone?.(),
    });
    return () => ctl.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  return (
    <div className="card3d" {...pointerTiltHandlers()}>
      <motion.div className="card3d-inner" style={{ rotateY }}>
        <div className="card3d-face is-back">
          <CardBack />
        </div>
        <div className="card3d-face is-front">
          <CardFront card={card} intensity={intensity} />
        </div>
      </motion.div>
    </div>
  );
}
