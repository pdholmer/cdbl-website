/**
 * Youth baseball field, top-down, in feet. Home plate's point is the origin, x runs toward
 * first base's side and y runs toward second base. The drawing reads every number from here.
 */
export const BASE_PATH = 60; // feet between bases
export const PITCHING_DISTANCE = 46; // feet from home to the pitcher's plate, on the home-to-second line
export const FENCE = 200; // feet down each foul line

const half = BASE_PATH / Math.SQRT2;

export const FIELD = {
  home: { x: 0, y: 0 },
  first: { x: half, y: half },
  second: { x: 0, y: half * 2 },
  third: { x: -half, y: half },
  /** Middle of the infield square. */
  center: { x: 0, y: half },
  mound: { x: 0, y: PITCHING_DISTANCE, r: 5 },
  /** Where each foul line meets the outfield arc. */
  foulRight: { x: FENCE / Math.SQRT2, y: FENCE / Math.SQRT2 },
  foulLeft: { x: -FENCE / Math.SQRT2, y: FENCE / Math.SQRT2 },
} as const;
