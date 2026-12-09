const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/** Pointer-driven tilt for desktop mouse / pen; disabled on touch phones. */
export function pointerTiltHandlers() {
  return {
    onPointerMove(e: React.PointerEvent<HTMLElement>) {
      if (e.pointerType === 'touch') return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      el.style.setProperty('--px', clamp(((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', clamp(((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    },
    onPointerLeave(e: React.PointerEvent<HTMLElement>) {
      if (e.pointerType === 'touch') return;
      e.currentTarget.style.removeProperty('--px');
      e.currentTarget.style.removeProperty('--py');
    },
  };
}
