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
  inHouseTournamentStart: "2027-06-25",
  inHouseTournamentEnd: "2027-06-27",
  inHouseChampionship: "2027-06-28",
  travelWinterTrainingStarts: "2027-01-02",
  travelChsPracticesStart: "2027-01-10",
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

/** "Jan 1" */
export const shortMonthDay = (iso: string) => `${MONTHS[parts(iso).m - 1].slice(0, 3)} ${parts(iso).d}`;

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

/** "June 25–27" when both dates share a month */
const dayRange = (startIso: string, endIso: string) => {
  const a = parts(startIso);
  const b = parts(endIso);
  return a.m === b.m && a.y === b.y ? `${MONTHS[a.m - 1]} ${a.d}–${b.d}` : `${monthDay(startIso)} – ${monthDay(endIso)}`;
};

/** "Tryout registration opens June 1, 2027" */
export const travelTryoutRegistrationOpensLine = `Tryout registration opens ${fullDate(SEASON_2027.travelTryoutRegistrationOpens)}`;
/** "2027 tryouts: July 13–20, 2027." */
export const travelTryoutDatesLine = `2027 tryouts: ${travelTryoutDates}.`;

/** In-House season, said one way everywhere. */
export const inHouseSeasonShort = "April to late June";
/** "June 25–27" */
export const inHouseTournamentDates = dayRange(SEASON_2027.inHouseTournamentStart, SEASON_2027.inHouseTournamentEnd);
/** "Championship on June 28" */
export const inHouseChampionshipLabel = `Championship on ${monthDay(SEASON_2027.inHouseChampionship)}`;
/** "Practices begin April 5, Opening Day is April 24, the In-House Tournament is June 25–27, and the Championship is June 28, 2027." */
export const inHouseSeasonLine = `Practices begin ${monthDay(SEASON_2027.practicesBegin)}, Opening Day is ${monthDay(SEASON_2027.openingDay)}, the In-House Tournament is ${inHouseTournamentDates}, and the Championship is ${fullDate(SEASON_2027.inHouseChampionship)}.`;

/** 2027 In-House fees, confirmed by the board. `fee: null` shows as "TBD". */
export type DivisionKey = "tball" | "pinto" | "mustang" | "bronco" | "pony" | "colt";
export const IN_HOUSE_FEES_2027: { key: DivisionKey; name: string; ages: string; format: string; fee: number | null }[] = [
  { key: "tball", name: "T-Ball", ages: "4-6", format: "Tee Ball", fee: 195 },
  { key: "pinto", name: "Pinto", ages: "7-8", format: "Coach Pitch", fee: 250 },
  { key: "mustang", name: "Mustang", ages: "9-10", format: "Player Pitch", fee: 275 },
  { key: "bronco", name: "Bronco", ages: "11-12", format: "Player Pitch", fee: 275 },
  { key: "pony", name: "Pony", ages: "13-14", format: "Player Pitch", fee: 335 },
  { key: "colt", name: "Colt", ages: "15-18", format: "Player Pitch", fee: 360 },
];

/**
 * SportsConnect has ONE program for every In-House division and places each player by birth date.
 * There are no per-division links: every division card opens the parent portal.
 */
export const inHouseRegistrationUrl = SPORTSCONNECT_PORTAL_URL;

/** What a family does after the jump to SportsConnect, in order. */
export const SPORTSCONNECT_STEPS = [
  "Sign in or create your SportsConnect account.",
  'Choose "Register My Players".',
  'Pick "2027 In-House Registration". We place your player by age.',
] as const;
/** "Registration closes March 6. No late sign-ups." */
export const registrationClosesLine = `Registration closes ${monthDay(SEASON_2027.inHouseRegistrationCloses)}. No late sign-ups.`;

/** Youngest and oldest In-House ages, read from the division list. */
const inHouseAges = IN_HOUSE_FEES_2027.flatMap((d) => (d.ages.match(/\d+/g) ?? []).map(Number));
/** "4 to 18" */
export const inHouseAgeSpan = `${Math.min(...inHouseAges)} to ${Math.max(...inHouseAges)}`;
/** "4-18" */
export const inHouseAgeSpanShort = `${Math.min(...inHouseAges)}-${Math.max(...inHouseAges)}`;
/** "T-Ball through Colt" */
export const inHouseDivisionSpan = `${IN_HOUSE_FEES_2027[0].name} through ${IN_HOUSE_FEES_2027[IN_HOUSE_FEES_2027.length - 1].name}`;
/** Names any division without a confirmed fee; empty when every fee is set. */
export const noFeeDivisionsNote = IN_HOUSE_FEES_2027.filter((d) => d.fee == null)
  .map((d) => `${d.name}, ages ${d.ages}: fee TBD.`)
  .join(" ");
export const feeLabel = (fee: number | null) => (fee == null ? "TBD" : `$${fee}`);
export const inHouseFeeFor = (divisionName: string) =>
  feeLabel(IN_HOUSE_FEES_2027.find((d) => d.name.toLowerCase() === divisionName.toLowerCase())?.fee ?? null);
/** "$195-$335" */
export const inHouseFeeRange = (() => {
  const fees = IN_HOUSE_FEES_2027.map((d) => d.fee).filter((f): f is number => f != null);
  return `$${Math.min(...fees)}-$${Math.max(...fees)}`;
})();
export const feesNote = "SportsConnect shows the final amount at checkout.";

/** In-House weekly load, by division. */
export const IN_HOUSE_WEEKLY = [
  { divisions: "T-Ball", load: "1 practice + Saturday games" },
  { divisions: "Pinto, Mustang and Bronco", load: "2 practices + 1-2 games" },
  { divisions: "Pony and Colt", load: "2-3 practices + 2 games" },
] as const;
export const inHouseWeeklyFor = (divisionName: string) =>
  IN_HOUSE_WEEKLY.find((w) => w.divisions.toLowerCase().includes(divisionName.toLowerCase()))?.load ?? "";
export const inHouseWeeklySummary = "1-2 games plus practices per week, varies by division";

/** Rockets Travel ages, said from one place. */
export const TRAVEL_AGES = { min: 8, max: 14 } as const;
/** "8 to 14" */
export const travelAgeSpan = `${TRAVEL_AGES.min} to ${TRAVEL_AGES.max}`;
/** "8–14" */
export const travelAgeSpanDash = `${TRAVEL_AGES.min}–${TRAVEL_AGES.max}`;
/** "Ages 8-14 (8U through 14U)" */
export const travelAgeGroupsLine = `Ages ${TRAVEL_AGES.min}-${TRAVEL_AGES.max} (${TRAVEL_AGES.min}U through ${TRAVEL_AGES.max}U)`;

/** Travel season, said one way everywhere. */
export const travelWinterTrainingLine = `Winter training starts in January (Elburn facility ${monthDay(SEASON_2027.travelWinterTrainingStarts)}, CHS practices ${monthDay(SEASON_2027.travelChsPracticesStart)}).`;
export const travelGamesLine = "Games and 5-8 weekend tournaments run April through July.";
export const travelPracticesLine = "Practices are set by each team.";
export const travelSeasonLine = `${travelWinterTrainingLine} ${travelGamesLine} ${travelPracticesLine}`;

/** League age. */
export const FOUNDED_YEAR = 1987;
export const SEASON_NUMBER_2027 = "40th";

/** "Fees are posted when tryout registration opens June 1, 2027." */
export const travelFeesPendingLine = `Fees are posted when tryout registration opens ${fullDate(SEASON_2027.travelTryoutRegistrationOpens)}.`;

/** Four proof slots. Unconfirmed values stay empty and are never rendered. */
export const PROOF_STATS = {
  founding: `Since ${FOUNDED_YEAR}`,
  players: "",
  teams: "",
  volunteers: "",
} as const;
export const visibleProofStats = (stats: Record<string, string> = PROOF_STATS) =>
  Object.entries(stats).filter(([, value]) => value.trim().length > 0);

export interface SeasonDate {
  iso: string;
  date: string;
  label: string;
  /** Marks the one red row. */
  openingDay?: boolean;
  /** Rockets Travel dates; the rest are In-House. */
  travel?: boolean;
}
const shortDayRange = (startIso: string, endIso: string) => `${shortMonthDay(startIso)}–${parts(endIso).d}`;

/**
 * Every 2027 date, in calendar order. The full list is shown on the Schedule page;
 * other pages show a few rows of it. One wording per date, used everywhere.
 */
export const SEASON_DATES: SeasonDate[] = [
  { iso: SEASON_2027.inHouseRegistrationOpens, date: shortMonthDay(SEASON_2027.inHouseRegistrationOpens), label: "Registration opens" },
  { iso: SEASON_2027.inHouseRegistrationCloses, date: shortMonthDay(SEASON_2027.inHouseRegistrationCloses), label: "Registration closes" },
  { iso: SEASON_2027.draftDay, date: shortMonthDay(SEASON_2027.draftDay), label: "Draft Day" },
  { iso: SEASON_2027.practicesBegin, date: shortMonthDay(SEASON_2027.practicesBegin), label: "Practices begin" },
  { iso: SEASON_2027.openingDay, date: shortMonthDay(SEASON_2027.openingDay), label: "Opening Day", openingDay: true },
  { iso: SEASON_2027.travelTryoutRegistrationOpens, date: shortMonthDay(SEASON_2027.travelTryoutRegistrationOpens), label: "Travel tryout sign-up opens", travel: true },
  { iso: SEASON_2027.inHouseTournamentEnd, date: shortDayRange(SEASON_2027.inHouseTournamentStart, SEASON_2027.inHouseTournamentEnd), label: "In-House Tournament" },
  { iso: SEASON_2027.inHouseChampionship, date: shortMonthDay(SEASON_2027.inHouseChampionship), label: "Championship" },
  { iso: SEASON_2027.travelTryoutsEnd, date: shortDayRange(SEASON_2027.travelTryoutsStart, SEASON_2027.travelTryoutsEnd), label: "Travel tryouts", travel: true },
].sort((a, b) => a.iso.localeCompare(b.iso));

/** The In-House dates only. */
export const SEASON_KEY_DATES: SeasonDate[] = SEASON_DATES.filter((d) => !d.travel);
/** In-House dates that are today or later. */
export const upcomingKeyDates = (today: string = todayISO()) => SEASON_KEY_DATES.filter((d) => d.iso >= today);
/** The next few dates of any kind, for pages that point at the Schedule page for the rest. */
export const nextSeasonDates = (count = 3, today: string = todayISO()) => SEASON_DATES.filter((d) => d.iso >= today).slice(0, count);
/** Draft Day, first practices and Opening Day: the three dates a new In-House family needs. */
export const inHouseKickoffDates = SEASON_DATES.filter((d) =>
  [SEASON_2027.draftDay, SEASON_2027.practicesBegin, SEASON_2027.openingDay].includes(d.iso as never) && !d.travel,
);

/** "Game schedules are posted on SportsConnect after the March 13 draft." */
export const gameSchedulesLine = `Game schedules are posted on SportsConnect after the ${monthDay(SEASON_2027.draftDay)} draft.`;
export type TravelTryoutState = "before" | "open" | "over";
/** Before June 1 there is nothing to sign up for; after the last tryout day the window is over. */
export const travelTryoutState = (today: string = todayISO()): TravelTryoutState =>
  today < SEASON_2027.travelTryoutRegistrationOpens ? "before" : today <= SEASON_2027.travelTryoutsEnd ? "open" : "over";
/** "Tryout sign-up opens June 1" */
export const travelTryoutSignUpOpensLine = `Tryout sign-up opens ${monthDay(SEASON_2027.travelTryoutRegistrationOpens)}`;

/** Homepage. */
export const homeHeroLabel = "Central District Baseball League";
/** "Youth baseball for Burlington & Plato Center since 1987. Ages 4 to 18. 2027 sign-ups run January 1 to March 6." */
export const homeHeroBody = (today: string = todayISO()) =>
  `Youth baseball for Burlington & Plato Center since ${FOUNDED_YEAR}. Ages ${inHouseAgeSpan}. ${
    inHouseRegistrationState(today) === "closed" ? `${inHouseRegistrationMessage(today)}.` : `2027 sign-ups run ${inHouseRegistrationRangeShort}.`
  }`;
/** "Ages 4 to 18. No tryouts. Every player gets a team, games April to late June." */
export const homeInHouseLine = `Ages ${inHouseAgeSpan}. No tryouts. Every player gets a team, games ${inHouseSeasonShort}.`;
/** "Ages 8 to 14. Tryouts July 13 to 20. Tryout sign-up opens June 1." */
export const homeTravelLine = `Ages ${travelAgeSpan}. Tryouts ${monthDay(SEASON_2027.travelTryoutsStart)} to ${
  parts(SEASON_2027.travelTryoutsStart).m === parts(SEASON_2027.travelTryoutsEnd).m ? parts(SEASON_2027.travelTryoutsEnd).d : monthDay(SEASON_2027.travelTryoutsEnd)
}. ${travelTryoutSignUpOpensLine}.`;
