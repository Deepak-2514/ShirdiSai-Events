/**
 * Hand-placed balloon clusters for the testimonials ground. Flat colours from
 * the studio's own work (sage, gold, lilac, blush, saffron), a knot and a
 * string each. Decorative only.
 */
type B = { x: number; y: number; r: number; c: string; s: number };

const LEFT: B[] = [
  { x: 40, y: 150, r: -8, c: "#a3b18a", s: 1.15 },
  { x: 118, y: 70, r: 6, c: "#e6c76a", s: 1 },
  { x: 150, y: 190, r: 10, c: "#c9b8e8", s: 0.9 },
  { x: 70, y: 285, r: -4, c: "#e8943a", s: 0.8 },
  { x: 20, y: 30, r: -12, c: "#f2b5c0", s: 0.7 },
];
const RIGHT: B[] = [
  { x: 120, y: 120, r: 8, c: "#c9b8e8", s: 1.15 },
  { x: 40, y: 50, r: -6, c: "#a3b18a", s: 0.95 },
  { x: 25, y: 185, r: -10, c: "#f2b5c0", s: 0.9 },
  { x: 100, y: 280, r: 4, c: "#e6c76a", s: 0.8 },
  { x: 150, y: 10, r: 12, c: "#e8943a", s: 0.65 },
];

function Cluster({ items }: { items: B[] }) {
  return (
    <svg viewBox="0 0 200 420" aria-hidden="true" className="h-full w-full overflow-visible">
      {items.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`}>
          <path d="M0 40 C-8 80 10 110 0 170" fill="none" stroke="#4f5d3a" strokeOpacity=".45" strokeWidth="1.2" />
          <ellipse cx="0" cy="0" rx="30" ry="38" fill={b.c} />
          <path d="M-5 38 L5 38 L0 46 Z" fill={b.c} />
          <ellipse cx="-10" cy="-14" rx="6" ry="11" fill="#fff" fillOpacity=".35" transform="rotate(20 -10 -14)" />
        </g>
      ))}
    </svg>
  );
}

export default function Balloons() {
  return (
    <>
      <div className="pointer-events-none absolute -top-6 -left-6 h-[190px] w-[90px] sm:h-[380px] sm:w-[180px] lg:-left-2 lg:h-[460px] lg:w-[220px]">
        <Cluster items={LEFT} />
      </div>
      <div className="pointer-events-none absolute -top-6 -right-6 h-[190px] w-[90px] sm:h-[380px] sm:w-[180px] lg:-right-2 lg:h-[460px] lg:w-[220px]">
        <Cluster items={RIGHT} />
      </div>
    </>
  );
}
