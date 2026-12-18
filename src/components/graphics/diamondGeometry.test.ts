import { describe, expect, it } from "vitest";
import { BASE_PATH, FIELD } from "./diamondGeometry";

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

describe("baseball diamond geometry", () => {
  it("is a square infield turned 45 degrees with home at the bottom", () => {
    const { home, first, second, third } = FIELD;
    for (const [a, b] of [[home, first], [first, second], [second, third], [third, home]]) {
      expect(dist(a, b)).toBeCloseTo(BASE_PATH, 6);
    }
    expect(dist(home, second)).toBeCloseTo(dist(first, third), 6);
    expect(home.y).toBeLessThan(Math.min(first.y, second.y, third.y));
    expect(first.x).toBeCloseTo(-third.x, 6);
  });

  it("puts the mound on the home-to-second line, 46/60 of a base path from home", () => {
    expect(FIELD.mound.x).toBe(0);
    expect(FIELD.second.x).toBe(0);
    expect(dist(FIELD.home, FIELD.mound) / BASE_PATH).toBeCloseTo(46 / 60, 6);
    expect(FIELD.mound.y).toBeLessThan(FIELD.second.y);
  });
});
