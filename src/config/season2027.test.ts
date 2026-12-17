import { describe, expect, it } from "vitest";
import { inHouseRegistrationMessage, inHouseRegistrationRange, inHouseRegistrationState, travelTryoutLine, travelTryoutRegistrationIsOpen } from "./season2027";

describe("2027 In-House registration message", () => {
  it("says it opens December 21 before Dec 21, 2026", () => {
    expect(inHouseRegistrationState("2026-12-20")).toBe("before");
    expect(inHouseRegistrationMessage("2026-12-20")).toBe("2027 In-House registration opens December 21");
  });
  it("is open from Dec 21, 2026 through Mar 6, 2027", () => {
    expect(inHouseRegistrationState("2026-12-21")).toBe("open");
    expect(inHouseRegistrationState("2027-03-06")).toBe("open");
    expect(inHouseRegistrationMessage("2027-01-15")).toBe("2027 In-House registration is open. Closes March 6.");
  });
  it("is closed after Mar 6, 2027", () => {
    expect(inHouseRegistrationState("2027-03-07")).toBe("closed");
    expect(inHouseRegistrationMessage("2027-03-07")).toBe("2027 In-House registration is closed");
  });
  it("words the registration range and tryout line from the board dates", () => {
    expect(inHouseRegistrationRange).toBe("December 21, 2026 to March 6, 2027");
    expect(travelTryoutLine).toBe("2027 tryouts: July 13–20, 2027. Tryout registration opens June 1, 2027.");
  });
  it("opens travel tryout registration on Jun 1, 2027", () => {
    expect(travelTryoutRegistrationIsOpen("2027-05-31")).toBe(false);
    expect(travelTryoutRegistrationIsOpen("2027-06-01")).toBe(true);
  });
});
