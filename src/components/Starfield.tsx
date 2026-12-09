import { useEffect, useRef } from 'react';

/** Slowly drifting, twinkling night sky with the occasional shooting star. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: true })!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.25 : 1.5);
    const frameInterval = isCoarse ? 1000 / 30 : 1000 / 45;

    let w = 0;
    let h = 0;
    let raf = 0;
    let lastDraw = 0;

    type Star = { x: number; y: number; size: number; tw: number; sp: number; gold: boolean };
    let stars: Star[] = [];
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = isCoarse ? 4200 : 3000;
      const count = Math.min(180, Math.round((w * h) / density));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.4 + 0.6,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.02 + 0.004,
        gold: Math.random() < 0.14,
      }));
    };

    const draw = (t: number) => {
      if (!reduce) raf = requestAnimationFrame(draw);
      if (!reduce && lastDraw && t - lastDraw < frameInterval) return;
      const dt = lastDraw ? Math.min(3, (t - lastDraw) / 16.67) : 1;
      lastDraw = t;

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const a = reduce ? 0.7 : 0.45 + Math.sin(s.tw + t * 0.0015 * (s.sp * 60)) * 0.4;
        ctx.globalAlpha = a < 0.05 ? 0.05 : a;
        ctx.fillStyle = s.gold ? '#F3E5AB' : '#F8F9FA';
        ctx.fillRect(s.x, s.y, s.size, s.size);
        if (!reduce) {
          s.y += s.sp * 0.6 * dt;
          if (s.y > h) s.y = 0;
        }
      }
      if (!reduce) {
        if (!shooting && Math.random() < 0.003 * dt) {
          shooting = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, vx: 7, vy: 3, life: 1 };
        }
        if (shooting) {
          const s = shooting;
          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
          grad.addColorStop(0, `rgba(243,229,171,${s.life})`);
          grad.addColorStop(1, 'rgba(243,229,171,0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
          ctx.stroke();
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= 0.012 * dt;
          if (s.life <= 0 || s.x > w || s.y > h) shooting = null;
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    if (reduce) {
      draw(0);
    } else {
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize, { passive: true });
    const onVis = () => {
      cancelAnimationFrame(raf);
      lastDraw = 0;
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
