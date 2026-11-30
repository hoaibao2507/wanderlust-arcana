import { useEffect } from 'react';

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Feeds phone tilt (gyroscope) into CSS variables `--dev-x` / `--dev-y` (−1…1) on <html>,
 * which drive the holographic foil and the card's parallax. No React re-renders involved.
 */
export function useDeviceTilt() {
  useEffect(() => {
    let frame = 0;
    let x = 0;
    let y = 0;
    const root = document.documentElement;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      x = clamp(e.gamma / 30);
      y = clamp((e.beta - 45) / 30);
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          root.style.setProperty('--dev-x', x.toFixed(3));
          root.style.setProperty('--dev-y', y.toFixed(3));
        });
      }
    };
    window.addEventListener('deviceorientation', onOrient);
    return () => {
      window.removeEventListener('deviceorientation', onOrient);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/** iOS 13+ requires an explicit permission prompt, triggered by a user gesture. */
export async function requestTiltPermission() {
  const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
  if (DOE && typeof DOE.requestPermission === 'function') {
    try {
      await DOE.requestPermission();
    } catch {
      /* user declined — pointer tilt still works */
    }
  }
}

/** Pointer-driven tilt for a single element (desktop / touch drag). */
export function pointerTiltHandlers() {
  return {
    onPointerMove(e: React.PointerEvent<HTMLElement>) {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', clamp(((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', clamp(((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    },
    onPointerLeave(e: React.PointerEvent<HTMLElement>) {
      e.currentTarget.style.removeProperty('--px');
      e.currentTarget.style.removeProperty('--py');
    },
  };
}
