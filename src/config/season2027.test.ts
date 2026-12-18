import { describe, expect, it } from "vitest";
import { inHouseRegistrationMessage, inHouseRegistrationRange, inHouseRegistrationState, travelTryoutLine, travelTryoutRegistrationIsOpen } from "./season2027";

describe("2027 In-House registration message", () => {
  it("says it opens January 1 before Jan 1, 2027", () => {
    expect(inHouseRegistrationState("2026-12-31")).toBe("before");
    expect(inHouseRegistrationMessage("2026-12-31")).toBe("2027 In-House registration opens January 1");
  });
  it("is open from Jan 1, 2027 through Mar 6, 2027", () => {
    expect(inHouseRegistrationState("2027-01-01")).toBe("open");
    expect(inHouseRegistrationState("2027-03-06")).toBe("open");
    expect(inHouseRegistrationMessage("2027-01-15")).toBe("2027 In-House registration is open. Closes March 6.");
  });
  it("is closed after Mar 6, 2027", () => {
    expect(inHouseRegistrationState("2027-03-07")).toBe("closed");
    expect(inHouseRegistrationMessage("2027-03-07")).toBe("2027 In-House registration is closed");
  });
  it("words the registration range and tryout line from the board dates", () => {
    expect(inHouseRegistrationRange).toBe("January 1 to March 6, 2027");
    expect(travelTryoutLine).toBe("2027 tryouts: July 13–20, 2027. Tryout registration opens June 1, 2027.");
  });
  it("opens travel tryout registration on Jun 1, 2027", () => {
    expect(travelTryoutRegistrationIsOpen("2027-05-31")).toBe(false);
    expect(travelTryoutRegistrationIsOpen("2027-06-01")).toBe(true);
  });
});

describe("2027 fees and season wording", () => {
  it("lists the board-confirmed 2027 In-House fees, with Bronco at the Mustang price", async () => {
    const { IN_HOUSE_FEES_2027, feeLabel, inHouseFeeFor, inHouseFeeRange } = await import("./season2027");
    expect(IN_HOUSE_FEES_2027.map((d) => `${d.name} ${feeLabel(d.fee)}`)).toEqual([
      "T-Ball $195", "Pinto $250", "Mustang $275", "Bronco $275", "Pony $335", "Colt TBD",
    ]);
    expect(inHouseFeeFor("Bronco")).toBe(inHouseFeeFor("Mustang"));
    expect(inHouseFeeRange).toBe("$195-$335");
  });
  it("states the In-House season dates one way", async () => {
    const { inHouseSeasonLine, inHouseWeeklyFor } = await import("./season2027");
    expect(inHouseSeasonLine).toBe("Practices begin April 5, Opening Day is April 24, the In-House Tournament is June 25–27, and Championship Monday is June 28, 2027.");
    expect(inHouseWeeklyFor("Bronco")).toBe("2 practices + 1-2 games");
  });
});

describe("on deck dates", () => {
  it("lists the board dates in order and marks only Opening Day", async () => {
    const { SEASON_KEY_DATES } = await import("./season2027");
    expect(SEASON_KEY_DATES.map((d) => `${d.date} ${d.label}`)).toEqual([
      "Jan 1 Registration opens", "Mar 6 Registration closes", "Mar 13 Draft Day", "Apr 5 Practices begin",
      "Apr 24 Opening Day", "Jun 25–27 In-House Tournament", "Jun 28 Championship Monday",
    ]);
    expect(SEASON_KEY_DATES.filter((d) => d.openingDay).map((d) => d.label)).toEqual(["Opening Day"]);
  });
  it("shows only dates that are today or later", async () => {
    const { upcomingKeyDates } = await import("./season2027");
    expect(upcomingKeyDates("2026-12-18")).toHaveLength(7);
    expect(upcomingKeyDates("2027-03-13").map((d) => d.label)[0]).toBe("Draft Day");
    expect(upcomingKeyDates("2027-06-26").map((d) => d.label)).toEqual(["In-House Tournament", "Championship Monday"]);
    expect(upcomingKeyDates("2027-06-29")).toEqual([]);
  });
});

describe("division registration links", () => {
  it("has one entry per division and falls back to the parent portal until a link is supplied", async () => {
    const { IN_HOUSE_FEES_2027, SPORTSCONNECT_PORTAL_URL, divisionRegistrationUrl, divisionRegistrationUrls } = await import("./season2027");
    expect(Object.keys(divisionRegistrationUrls)).toEqual(["tball", "pinto", "mustang", "bronco", "pony", "colt"]);
    expect(IN_HOUSE_FEES_2027.map((d) => d.key)).toEqual(Object.keys(divisionRegistrationUrls));
    expect(divisionRegistrationUrl("pinto")).toBe(SPORTSCONNECT_PORTAL_URL);
    const withLink = { ...divisionRegistrationUrls, pinto: "https://example.org/pinto" };
    expect(divisionRegistrationUrl("pinto", withLink)).toBe("https://example.org/pinto");
    expect(divisionRegistrationUrl("pony", withLink)).toBe(SPORTSCONNECT_PORTAL_URL);
  });
  it("names divisions without a fee instead of showing a price", async () => {
    const { noFeeDivisionsNote } = await import("./season2027");
    expect(noFeeDivisionsNote).toBe("Colt, ages 15+: fee TBD.");
  });
});

describe("homepage hero line", () => {
  it("gives the sign-up window from the board dates until registration closes", async () => {
    const { homeHeroSubline } = await import("./season2027");
    expect(homeHeroSubline("2026-12-18")).toBe("Sign-ups run January 1 to March 6. Ages 4 to 14, no tryouts.");
    expect(homeHeroSubline("2027-03-06")).toBe("Sign-ups run January 1 to March 6. Ages 4 to 14, no tryouts.");
    expect(homeHeroSubline("2027-03-07")).toBe("2027 In-House registration is closed.");
  });
});

describe("public proof slots", () => {
  it("shows only the confirmed founding fact and hides the three empty slots", async () => {
    const { PROOF_STATS, visibleProofStats } = await import("./season2027");
    expect(Object.values(PROOF_STATS)).toEqual(["Since 1987", "", "", ""]);
    expect(visibleProofStats()).toEqual([["founding", "Since 1987"]]);
    expect(visibleProofStats({ one: "", two: "  " })).toEqual([]);
  });
});
