/**
 * Board-approved 2027 dates and the SportsConnect link, in one place.
 * Edit the dates here; every public page reads them from this file.
 * Dates are YYYY-MM-DD.
 */
export const SPORTSCONNECT_PORTAL_URL = "https://registration.bluesombrero.com/84830";

export const SEASON_2027 = {
  inHouseRegistrationOpens: "2027-01-01",
  inHouseRegistrationCloses: "2027-03-06",
  draftDay: "2027-03-13",
  practicesBegin: "2027-04-05",
  openingDay: "2027-04-24",
  travelTryoutRegistrationOpens: "2027-06-01",
  travelTryoutsStart: "2027-07-13",
  travelTryoutsEnd: "2027-07-20",
} as const;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const parts = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
};

/** "January 1" */
export const monthDay = (iso: string) => `${MONTHS[parts(iso).m - 1]} ${parts(iso).d}`;
/** "January 1, 2027" */
export const fullDate = (iso: string) => `${monthDay(iso)}, ${parts(iso).y}`;
/** "Jan 1, 2027" */
export const shortDate = (iso: string) => `${MONTHS[parts(iso).m - 1].slice(0, 3)} ${parts(iso).d}, ${parts(iso).y}`;

/** Today's date on the visitor's device, as YYYY-MM-DD. */
export const todayISO = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
};

export type InHouseRegistrationState = "before" | "open" | "closed";

export const inHouseRegistrationState = (today: string = todayISO()): InHouseRegistrationState => {
  if (today < SEASON_2027.inHouseRegistrationOpens) return "before";
  if (today <= SEASON_2027.inHouseRegistrationCloses) return "open";
  return "closed";
};

export const inHouseRegistrationMessage = (today: string = todayISO()) => {
  const state = inHouseRegistrationState(today);
  if (state === "before") return `2027 In-House registration opens ${monthDay(SEASON_2027.inHouseRegistrationOpens)}`;
  if (state === "open") return `2027 In-House registration is open. Closes ${monthDay(SEASON_2027.inHouseRegistrationCloses)}.`;
  return "2027 In-House registration is closed";
};

/** "January 1 to March 6, 2027" (the year is said once when both dates share it) */
export const inHouseRegistrationRange = `${
  parts(SEASON_2027.inHouseRegistrationOpens).y === parts(SEASON_2027.inHouseRegistrationCloses).y
    ? monthDay(SEASON_2027.inHouseRegistrationOpens)
    : fullDate(SEASON_2027.inHouseRegistrationOpens)
} to ${fullDate(SEASON_2027.inHouseRegistrationCloses)}`;
/** "January 1 to March 6" */
export const inHouseRegistrationRangeShort = `${monthDay(SEASON_2027.inHouseRegistrationOpens)} to ${monthDay(SEASON_2027.inHouseRegistrationCloses)}`;

/** "July 13–20, 2027" */
export const travelTryoutDates = (() => {
  const a = parts(SEASON_2027.travelTryoutsStart);
  const b = parts(SEASON_2027.travelTryoutsEnd);
  return a.m === b.m && a.y === b.y
    ? `${MONTHS[a.m - 1]} ${a.d}–${b.d}, ${a.y}`
    : `${fullDate(SEASON_2027.travelTryoutsStart)} – ${fullDate(SEASON_2027.travelTryoutsEnd)}`;
})();

export const travelTryoutRegistrationIsOpen = (today: string = todayISO()) =>
  today >= SEASON_2027.travelTryoutRegistrationOpens && today <= SEASON_2027.travelTryoutsEnd;

/** "2027 tryouts: July 13–20, 2027. Tryout registration opens June 1, 2027." */
export const travelTryoutLine = `2027 tryouts: ${travelTryoutDates}. Tryout registration opens ${fullDate(SEASON_2027.travelTryoutRegistrationOpens)}.`;

/** "The 2027 schedule will be posted after the March 13 draft." */
export const schedulePendingMessage = `The 2027 schedule will be posted after the ${monthDay(SEASON_2027.draftDay)} draft.`;

/** "2027 teams are set after the March 13 draft." */
export const teamsPendingMessage = `2027 teams are set after the ${monthDay(SEASON_2027.draftDay)} draft.`;
