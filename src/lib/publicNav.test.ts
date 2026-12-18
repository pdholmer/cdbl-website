import { describe, expect, it } from "vitest";
import { PUBLIC_NAV, isBackEndPath, visibleNav } from "./publicNav";
import { searchPages } from "@/data/searchData";

describe("public navigation", () => {
  it("shows only In-House, Travel, Schedule and About in the top bar", () => {
    expect(PUBLIC_NAV.filter((i) => i.bar).map((i) => `${i.label} ${i.to}`)).toEqual([
      "In-House /in-house", "Travel /travel", "Schedule /schedule", "About /about",
    ]);
  });
  it("lists the menu groups in Paul's order", () => {
    expect(PUBLIC_NAV.map((i) => `${i.label}: ${(i.children ?? []).map((c) => c.label).join(", ")}`)).toEqual([
      "In-House: Overview, Teams & Divisions, Registration, Schedule, Rules & FAQ",
      "Travel: Overview, Tryouts & Registration, Travel FAQ",
      "Schedule: ",
      "About: New to CDBL?, About Us, Board & Leadership, Fields, Rules & Policies",
      "Get Involved: Volunteer, Donate, Sponsors, Shop Spirit Wear, Contact",
    ]);
  });
  it("never lists a destination twice", () => {
    const destinations = PUBLIC_NAV.flatMap((i) => (i.children ? i.children.map((c) => c.to) : [i.to]));
    expect(new Set(destinations).size).toBe(destinations.length);
  });
  it("never points at the sign-in screens or the signed-in app", () => {
    const all = PUBLIC_NAV.flatMap((i) => [i.to, ...(i.children ?? []).map((c) => c.to)]);
    expect(all.filter(isBackEndPath)).toEqual([]);
    expect(searchPages.map((p) => p.path).filter(isBackEndPath)).toEqual([]);
    expect(isBackEndPath("/admin/players")).toBe(true);
    expect(isBackEndPath("/accountability")).toBe(false);
  });
  it("drops hidden pages from groups", () => {
    const nav = visibleNav(new Set(["shop", "schedule"]));
    expect(nav.map((i) => i.label)).toEqual(["In-House", "Travel", "About", "Get Involved"]);
    expect(nav[3].children?.map((c) => c.label)).not.toContain("Shop Spirit Wear");
  });
});
