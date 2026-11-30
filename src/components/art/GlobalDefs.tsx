/**
 * Shared SVG paint servers, mounted once and never hidden, so every card back
 * can reference them by id without duplicating <defs> (duplicate ids inside
 * hidden subtrees break gradients in some browsers).
 */
export function GlobalDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="cb-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#1c2540" />
          <stop offset=".6" stopColor="#121829" />
          <stop offset="1" stopColor="#0B0E14" />
        </radialGradient>
        <linearGradient id="cb-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8EFC4" />
          <stop offset=".4" stopColor="#D4AF37" />
          <stop offset=".7" stopColor="#B8932A" />
          <stop offset="1" stopColor="#F3E5AB" />
        </linearGradient>
        <pattern id="cb-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r=".55" fill="#D4AF37" opacity=".25" />
        </pattern>
      </defs>
    </svg>
  );
}
