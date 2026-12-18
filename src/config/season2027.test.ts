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

describe("homepage key dates", () => {
  it("shows registration, draft, practices and Opening Day from the board dates", async () => {
    const { HOME_KEY_DATES } = await import("./season2027");
    expect(HOME_KEY_DATES.map((d) => `${d.label} ${d.date}`)).toEqual([
      "Reg opens Jan 1", "Reg closes Mar 6", "Draft Mar 13", "Practices Apr 5", "Opening Day Apr 24",
    ]);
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
