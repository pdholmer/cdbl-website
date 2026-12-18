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
      "T-Ball $195", "Pinto $250", "Mustang $275", "Bronco $275", "Pony $335", "Colt $360",
    ]);
    expect(inHouseFeeFor("Bronco")).toBe(inHouseFeeFor("Mustang"));
    expect(inHouseFeeRange).toBe("$195-$360");
  });
  it("states the In-House season dates one way", async () => {
    const { inHouseSeasonLine, inHouseWeeklyFor } = await import("./season2027");
    expect(inHouseSeasonLine).toBe("Practices begin April 5, Opening Day is April 24, the In-House Tournament is June 25–27, and the Championship is June 28, 2027.");
    expect(inHouseWeeklyFor("Bronco")).toBe("2 practices + 1-2 games");
  });
});

describe("on deck dates", () => {
  it("lists the board dates in order and marks only Opening Day", async () => {
    const { SEASON_KEY_DATES } = await import("./season2027");
    expect(SEASON_KEY_DATES.map((d) => `${d.date} ${d.label}`)).toEqual([
      "Jan 1 Registration opens", "Mar 6 Registration closes", "Mar 13 Draft Day", "Apr 5 Practices begin",
      "Apr 24 Opening Day", "Jun 25–27 In-House Tournament", "Jun 28 Championship",
    ]);
    expect(SEASON_KEY_DATES.filter((d) => d.openingDay).map((d) => d.label)).toEqual(["Opening Day"]);
  });
  it("shows only dates that are today or later", async () => {
    const { upcomingKeyDates } = await import("./season2027");
    expect(upcomingKeyDates("2026-12-18")).toHaveLength(7);
    expect(upcomingKeyDates("2027-03-13").map((d) => d.label)[0]).toBe("Draft Day");
    expect(upcomingKeyDates("2027-06-26").map((d) => d.label)).toEqual(["In-House Tournament", "Championship"]);
    expect(upcomingKeyDates("2027-06-29")).toEqual([]);
  });
});

describe("SportsConnect hand-off", () => {
  it("sends every division to the one parent portal", async () => {
    const { SPORTSCONNECT_PORTAL_URL, inHouseRegistrationUrl } = await import("./season2027");
    expect(inHouseRegistrationUrl).toBe("https://registration.bluesombrero.com/84830");
    expect(inHouseRegistrationUrl).toBe(SPORTSCONNECT_PORTAL_URL);
  });
  it("gives the three steps and the closing line", async () => {
    const { SPORTSCONNECT_STEPS, registrationClosesLine } = await import("./season2027");
    expect([...SPORTSCONNECT_STEPS]).toEqual([
      "Sign in or create your SportsConnect account.",
      'Choose "Register My Players".',
      'Pick "2027 In-House Registration". We place your player by age.',
    ]);
    expect(registrationClosesLine).toBe("Registration closes March 6. No late sign-ups.");
  });
  it("lists Colt as ages 15 to 18 at $360, with no division left without a fee", async () => {
    const { IN_HOUSE_FEES_2027, noFeeDivisionsNote, inHouseAgeSpan } = await import("./season2027");
    const colt = IN_HOUSE_FEES_2027.find((d) => d.key === "colt");
    expect(colt?.ages).toBe("15-18");
    expect(colt?.fee).toBe(360);
    expect(noFeeDivisionsNote).toBe("");
    expect(inHouseAgeSpan).toBe("4 to 18");
  });
});

describe("homepage", () => {
  it("builds the hero line from the founding year, the division ages and the board dates", async () => {
    const { homeHeroBody, homeHeroLabel } = await import("./season2027");
    expect(homeHeroLabel).toBe("Central District Baseball League");
    expect(homeHeroBody("2026-12-18")).toBe("Youth baseball for Burlington & Plato Center since 1987. Ages 4 to 18. 2027 sign-ups run January 1 to March 6.");
    expect(homeHeroBody("2027-03-07")).toBe("Youth baseball for Burlington & Plato Center since 1987. Ages 4 to 18. 2027 In-House registration is closed.");
  });
  it("shows only the next three dates", async () => {
    const { nextSeasonDates } = await import("./season2027");
    expect(nextSeasonDates(3, "2026-12-18").map((d) => `${d.date} ${d.label}`)).toEqual(["Jan 1 Registration opens", "Mar 6 Registration closes", "Mar 13 Draft Day"]);
    expect(nextSeasonDates(3, "2027-04-25").map((d) => d.label)).toEqual(["Travel tryout sign-up opens", "In-House Tournament", "Championship"]);
    expect(nextSeasonDates(3, "2027-07-21")).toEqual([]);
  });
  it("words the two program cards from the config", async () => {
    const { homeInHouseLine, homeTravelLine } = await import("./season2027");
    expect(homeInHouseLine).toBe("Ages 4 to 18. No tryouts. Every player gets a team, games April to late June.");
    expect(homeTravelLine).toBe("Ages 8 to 14. Tryouts July 13 to 20. Tryout sign-up opens June 1.");
  });
});

describe("travel tryout sign-up", () => {
  it("says it opens June 1 only before June 1, and is over after the last tryout day", async () => {
    const { travelTryoutState, travelAgeGroupsLine } = await import("./season2027");
    expect(travelTryoutState("2027-05-31")).toBe("before");
    expect(travelTryoutState("2027-06-01")).toBe("open");
    expect(travelTryoutState("2027-07-20")).toBe("open");
    expect(travelTryoutState("2027-07-21")).toBe("over");
    expect(travelAgeGroupsLine).toBe("Ages 8-14 (8U through 14U)");
  });
});

describe("full 2027 date list", () => {
  it("is in calendar order, with travel sign-up before the tournament and the Championship", async () => {
    const { SEASON_DATES } = await import("./season2027");
    expect(SEASON_DATES.map((d) => `${d.date} ${d.label}`)).toEqual([
      "Jan 1 Registration opens", "Mar 6 Registration closes", "Mar 13 Draft Day", "Apr 5 Practices begin", "Apr 24 Opening Day",
      "Jun 1 Travel tryout sign-up opens", "Jun 25–27 In-House Tournament", "Jun 28 Championship", "Jul 13–20 Travel tryouts",
    ]);
    expect([...SEASON_DATES].sort((a, b) => a.iso.localeCompare(b.iso))).toEqual(SEASON_DATES);
  });
  it("uses one wording: Opening Day and Championship", async () => {
    const { SEASON_DATES, inHouseSeasonLine, inHouseKickoffDates } = await import("./season2027");
    const text = SEASON_DATES.map((d) => d.label).join(" ") + inHouseSeasonLine;
    expect(text).not.toMatch(/Monday|[Pp]arade/);
    expect(inHouseKickoffDates.map((d) => d.label)).toEqual(["Draft Day", "Practices begin", "Opening Day"]);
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
