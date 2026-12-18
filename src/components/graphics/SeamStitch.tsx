/**
 * A baseball-seam stitch line: small V chevrons along a gentle curve.
 * A section divider. Use it once per page at most, never as a card edge.
 */
const W = 240;
const H = 20;
const STITCHES = 14;
// Gentle curve from left to right, rising a little in the middle.
const P0 = { x: 6, y: 14 };
const P1 = { x: W / 2, y: 2 };
const P2 = { x: W - 6, y: 14 };

const at = (t: number) => {
  const u = 1 - t;
  return {
    x: u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x,
    y: u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y,
    angle: (Math.atan2(2 * u * (P1.y - P0.y) + 2 * t * (P2.y - P1.y), 2 * u * (P1.x - P0.x) + 2 * t * (P2.x - P1.x)) * 180) / Math.PI,
  };
};

const SeamStitch = ({ className }: { className?: string }) => (
  <svg
    viewBox={`0 0 ${W} ${H}`}
    className={className}
    fill="none"
    stroke="hsl(var(--primary))"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {/* The seam itself, faint, with a stitch crossing it at each step. */}
    <path d={`M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`} strokeWidth={1} opacity={0.4} vectorEffect="non-scaling-stroke" />
    {Array.from({ length: STITCHES }, (_, i) => {
      const p = at((i + 0.5) / STITCHES);
      return (
        <polyline
          key={i}
          points="-2.5,-5 2,0 -2.5,5"
          transform={`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)})`}
          vectorEffect="non-scaling-stroke"
        />
      );
    })}
  </svg>
);

export default SeamStitch;
