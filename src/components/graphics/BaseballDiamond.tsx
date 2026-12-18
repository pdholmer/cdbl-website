import { FENCE, FIELD } from "./diamondGeometry";

/** Pixels per foot, and where home plate sits in the drawing. */
const S = 1.3;
const HOME = { x: 200, y: 280 };
const px = (p: { x: number; y: number }) => ({ x: HOME.x + p.x * S, y: HOME.y - p.y * S });
const pt = (p: { x: number; y: number }) => {
  const q = px(p);
  return `${q.x.toFixed(2)},${q.y.toFixed(2)}`;
};
const feet = (x: number, y: number) => ({ x, y });

/** A base drawn inside its corner of the infield, so its outer edges lie on the base lines. */
const base = (corner: { x: number; y: number }, inward: { x: number; y: number }) => {
  const k = 2.7; // feet, drawn larger than life so it reads at small sizes
  const c = feet(corner.x + inward.x * k, corner.y + inward.y * k);
  return [feet(c.x, c.y + k), feet(c.x + k, c.y), feet(c.x, c.y - k), feet(c.x - k, c.y)].map(pt).join(" ");
};

const VIEWS = {
  /** The whole field, foul pole to foul pole. */
  full: "0 8 400 292",
  /** Home plate, both batter's boxes and the catcher's box. */
  plate: "148 232 104 66",
} as const;

interface BaseballDiamondProps {
  view?: keyof typeof VIEWS;
  /** Strength of the secondary marks: infield tint, outfield arc and infield arc. 0 to 1. */
  accentOpacity?: number;
  /** Fill the box and crop instead of fitting inside it. */
  cover?: boolean;
  className?: string;
}

/** Code-drawn line drawing of a youth field. Decorative: it carries no information. */
const BaseballDiamond = ({ view = "full", accentOpacity = 1, cover = false, className }: BaseballDiamondProps) => {
  const stroke = "hsl(var(--primary))";
  const mound = px(FIELD.mound);
  const arcStart = px(FIELD.foulLeft);
  const arcEnd = px(FIELD.foulRight);
  // Infield arc: 50 feet from the pitcher's plate, from foul line to foul line.
  const a = (FIELD.mound.y + Math.sqrt(2 * 50 * 50 - FIELD.mound.y ** 2)) / 2;
  const inL = px(feet(-a, a));
  const inR = px(feet(a, a));
  const rect = (x1: number, y1: number, x2: number, y2: number) => {
    const p = px(feet(x1, y2));
    return { x: p.x, y: p.y, width: (x2 - x1) * S, height: (y2 - y1) * S };
  };

  return (
    <svg
      viewBox={VIEWS[view]}
      preserveAspectRatio={cover ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <g vectorEffect="non-scaling-stroke">
        {/* Infield */}
        <polygon
          points={[FIELD.home, FIELD.first, FIELD.second, FIELD.third].map(pt).join(" ")}
          fill="hsl(var(--infield, 217.5 53.3% 94.1%))"
          fillOpacity={accentOpacity}
          vectorEffect="non-scaling-stroke"
        />
        {/* Outfield arc and infield arc */}
        <g opacity={accentOpacity}>
          <path
            d={`M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${FENCE * S} ${FENCE * S} 0 0 1 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={`M ${inL.x.toFixed(2)} ${inL.y.toFixed(2)} A ${50 * S} ${50 * S} 0 0 1 ${inR.x.toFixed(2)} ${inR.y.toFixed(2)}`}
            vectorEffect="non-scaling-stroke"
          />
        </g>
        {/* Foul lines, from home past first and third */}
        <polyline points={[FIELD.foulLeft, FIELD.home, FIELD.foulRight].map(pt).join(" ")} vectorEffect="non-scaling-stroke" />
        {/* Bases */}
        <polygon points={base(FIELD.first, feet(-1, 0))} vectorEffect="non-scaling-stroke" />
        <polygon points={base(FIELD.second, feet(0, -1))} vectorEffect="non-scaling-stroke" />
        <polygon points={base(FIELD.third, feet(1, 0))} vectorEffect="non-scaling-stroke" />
        {/* Pitcher's mound and plate */}
        <circle cx={mound.x} cy={mound.y} r={FIELD.mound.r * S} vectorEffect="non-scaling-stroke" />
        <line x1={mound.x - 1.6} y1={mound.y} x2={mound.x + 1.6} y2={mound.y} vectorEffect="non-scaling-stroke" />
        {/* Home plate, point toward the catcher. Drawn about twice life size so it reads when small. */}
        <polygon
          points={[feet(0, 0), feet(-1.5, 1.5), feet(-1.5, 3), feet(1.5, 3), feet(1.5, 1.5)].map(pt).join(" ")}
          vectorEffect="non-scaling-stroke"
        />
        {/* Batter's boxes, one each side of the plate */}
        <rect {...rect(-6.5, -2.5, -2.5, 5.5)} vectorEffect="non-scaling-stroke" />
        <rect {...rect(2.5, -2.5, 6.5, 5.5)} vectorEffect="non-scaling-stroke" />
        {/* Catcher's box, running back from the batter's boxes behind the plate */}
        <polyline points={[feet(-3.7, -2.5), feet(-3.7, -9), feet(3.7, -9), feet(3.7, -2.5)].map(pt).join(" ")} vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
};

export default BaseballDiamond;
