import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ActionBar from "@/components/brand/ActionBar";
import DateRows from "@/components/brand/DateRows";
import { InHouseDivisionRows } from "@/components/brand/InHouseAgeCards";
import LinkTile from "@/components/brand/LinkTile";
import PageHero from "@/components/brand/PageHero";
import RegisterButton from "@/components/brand/RegisterButton";
import SportsConnectSteps, { HandoffBand } from "@/components/brand/SportsConnectSteps";
import ExternalMark from "@/components/brand/ExternalMark";
import { PHOTOS } from "@/components/brand/photos";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { usePrograms } from "@/hooks/usePrograms";
import { useAllPrograms } from "@/hooks/useAllPrograms";
import { useFAQs } from "@/hooks/useFAQs";
import {
  SEASON_2027,
  SPORTSCONNECT_PORTAL_URL,
  inHouseAgeSpanShort,
  inHouseDivisionSpan,
  inHouseFeeRange,
  inHouseRegistrationMessage,
  inHouseRegistrationRange,
  inHouseSeasonShort,
  inHouseTournamentDates,
  inHouseWeeklySummary,
  shortMonthDay,
  travelTryoutDates,
} from "@/config/season2027";

const shortRange = (text: string) => text.replace(/([A-Z][a-z]{2})[a-z]+ /g, "$1 ").replace(/, \d{4}$/, "");

/** Shown only while the league's own questions are loading or missing. */
const FALLBACK_FAQS = [
  {
    id: "scholarships",
    question: "Are scholarships or financial assistance available?",
    answer:
      "Yes! CDBL is committed to making baseball accessible to all families. We offer need-based scholarships and payment plans. Contact our Treasurer at treasurer@cdbaseball.org or 847-531-3237 for confidential assistance.",
  },
  {
    id: "siblings",
    question: "Do you offer sibling discounts or family caps?",
    answer:
      "Yes! Families registering multiple children receive a 10% discount on the second child and 15% on additional children. Maximum family fee is capped at $400 for in-house programs.",
  },
  {
    id: "equipment",
    question: "What equipment does my child need?",
    answer:
      "CDBL provides jerseys and hats. Players need: glove, bat (or can borrow team bats), helmet (face guard optional), baseball pants, cleats (no metal under age 13), athletic cup (recommended for all players), and water bottle. Catchers gear is provided by the league.",
  },
  {
    id: "volunteer",
    question: "What volunteer commitments are required?",
    answer:
      "All families are asked to volunteer for 2 concession stand shifts per season and help with one league event (opening day, field cleanup, etc.). Coaching and assistant coaching positions are always welcome but not required.",
  },
];

const Registration = () => {
  const { isLoading: programsLoading } = usePrograms();
  const { travelProgram } = useAllPrograms();
  const { faqs: allFaqs, isLoading: faqsLoading } = useFAQs();
  // In-House questions only; Travel questions live on /travel/faq.
  const inHouseFaqs = allFaqs?.filter((faq) => !travelProgram?.id || faq.program_id !== travelProgram.id);
  const faqs = inHouseFaqs && inHouseFaqs.length > 0 ? inHouseFaqs : FALLBACK_FAQS;

  const tryoutUrl = (travelProgram as any)?.tryout_registration_url?.trim() || null;
  const coachUrl = (travelProgram as any)?.coach_registration_url?.trim() || null;
  const showTravelBanner = Boolean(tryoutUrl || coachUrl);

  const isLoading = programsLoading || faqsLoading;
  const registrationMessage = inHouseRegistrationMessage();

  // In-House vs Travel, one row per fact. Phones show these as cards, wider screens as a table.
  const comparison: [string, string, string][] = [
    ["Age Groups", `Ages ${inHouseAgeSpanShort} (${inHouseDivisionSpan})`, "Ages 8-14 (8U through 14U)"],
    ["Registration Fee", `${inHouseFeeRange} per season`, "See Travel registration for fees"],
    ["Time Commitment", inHouseWeeklySummary, "Practices set by each team, plus games and 5-8 weekend tournaments"],
    ["Season Length", inHouseSeasonShort, "Winter training from January, games April through July"],
    ["Travel Required", "Local fields only", "Regional tournaments (weekend trips)"],
    ["Tryouts", "No tryouts - all players accepted", `Tryouts required (${travelTryoutDates})`],
    ["Competition Level", "Recreational, balanced teams", "Competitive"],
    ["Best For", "Learning fundamentals, having fun, all skill levels", "Experienced players seeking advanced competition"],
  ];

  const seasonDates = [
    { date: shortMonthDay(SEASON_2027.inHouseRegistrationOpens), label: "In-House registration opens" },
    { date: shortMonthDay(SEASON_2027.inHouseRegistrationCloses), label: "In-House registration closes" },
    { date: shortMonthDay(SEASON_2027.draftDay), label: "In-House Draft Day" },
    { date: shortMonthDay(SEASON_2027.practicesBegin), label: "In-House practices begin" },
    { date: shortMonthDay(SEASON_2027.openingDay), label: "Opening Day parade and first games", openingDay: true },
    { date: shortRange(inHouseTournamentDates), label: "In-House Tournament" },
    { date: shortMonthDay(SEASON_2027.inHouseChampionship), label: "Championship" },
    { date: shortMonthDay(SEASON_2027.travelTryoutRegistrationOpens), label: "Travel tryout registration opens" },
    { date: shortRange(travelTryoutDates), label: "2027 Travel tryouts" },
  ];

  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero photo={PHOTOS.mound} heading={registrationMessage}>
          <p className="v1-dek">2027 In-House registration runs {inHouseRegistrationRange} on SportsConnect.</p>
        </PageHero>

        <ActionBar href={SPORTSCONNECT_PORTAL_URL} title="Register now" detail="On SportsConnect" />
        <HandoffBand />

        {/* Opens and closes, side by side. */}
        <section aria-label="Registration window" className="pb-6 lg:pb-10">
          <div className="v1-wrap"><div className="grid grid-cols-2 gap-2.5 lg:max-w-2xl">
            {[
              { label: "Opens", iso: SEASON_2027.inHouseRegistrationOpens },
              { label: "Closes", iso: SEASON_2027.inHouseRegistrationCloses },
            ].map((item) => (
              <div key={item.label} className="v1-tile">
                <p className="v1-label !text-white/80">{item.label}</p>
                <p className="v1-display v1-d3 mt-2 !text-white">{shortMonthDay(item.iso)}</p>
              </div>
            ))}
          </div></div>
        </section>

        {/* Travel sign-ups, shown only when the league has posted the links. */}
        {showTravelBanner && (
          <section aria-labelledby="travel-open" style={{ background: "var(--v1-navy-field)" }} className="py-8 text-white">
            <div className="v1-wrap flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="v1-label">Now Open</p>
                <h2 id="travel-open" className="v1-display v1-d4 mt-2">2027 Travel Tryouts & Travel Coach Registration</h2>
                <p className="mt-2 max-w-[60ch]">Sign up for the CDBL Rockets 2027 season. Tryouts are {travelTryoutDates}.</p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                {tryoutUrl && (
                  <a href={tryoutUrl} target="_blank" rel="noopener noreferrer" className="btn-white">Register for Tryouts <ExternalMark /></a>
                )}
                {coachUrl && (
                  <a href={coachUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Coach Registration <ExternalMark /></a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Divisions and fees. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="fees">
          <div className="v1-wrap">
            <h2 id="fees" className="v1-display v1-d3">2027 fees</h2>
            <InHouseDivisionRows className="mt-5 lg:mt-7" />
          </div>
        </section>

        {/* Season dates and what the fee covers. */}
        <section aria-labelledby="season-dates" className="py-10 lg:py-16">
          <div className="v1-wrap lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
            <div>
              <h2 id="season-dates" className="v1-display v1-d3">Season Dates</h2>
              <DateRows items={seasonDates} className="mt-5 rounded-[10px]" />
            </div>
            <div className="v1-tile mt-6 lg:mt-0">
              <h2 className="v1-display v1-d4">What's Included</h2>
              <ul className="mt-3 space-y-1.5">
                <li>Official CDBL jersey</li>
                <li>MLB team hat</li>
                <li>End-of-season tournament</li>
              </ul>
            </div>
          </div>
        </section>

        {/* In-House vs Travel. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="compare">
          <div className="v1-wrap">
            <h2 id="compare" className="v1-display v1-d3">In-House vs Travel Baseball</h2>
            <p className="mt-3 max-w-[62ch] text-muted-foreground">
              Not sure which program is right for your child? Here's a quick comparison to help you decide.
            </p>

            {/* Phones: one card per row of the comparison. */}
            <div className="mt-6 space-y-2.5 md:hidden" data-testid="comparison-cards">
              {comparison.map(([feature, inHouse, travel]) => (
                <div key={feature} className="rounded-[10px] bg-card p-4" style={{ boxShadow: "var(--v1-shadow-card)" }}>
                  <p className="v1-display v1-d4">{feature}</p>
                  <dl className="mt-3 space-y-3">
                    <div>
                      <dt className="v1-label text-primary">In-House League</dt>
                      <dd className="mt-0.5">{inHouse}</dd>
                    </div>
                    <div>
                      <dt className="v1-label text-primary">Travel Baseball</dt>
                      <dd className="mt-0.5">{travel}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-8 hidden overflow-hidden rounded-[10px] bg-card md:block" style={{ boxShadow: "var(--v1-shadow-card)" }}>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-white" style={{ background: "var(--v1-navy-field)" }}>
                    <th className="v1-label p-4">Feature</th>
                    <th className="v1-label p-4">In-House League</th>
                    <th className="v1-label p-4">Travel Baseball</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([feature, inHouse, travel]) => (
                    <tr key={feature} className="border-t border-border align-top">
                      <th scope="row" className="p-4 font-semibold">{feature}</th>
                      <td className="p-4">{inHouse}</td>
                      <td className="p-4">{travel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* All players welcome. */}
        <section aria-labelledby="all-welcome" className="py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="all-welcome" className="v1-display v1-d3">All Players Welcome!</h2>
            <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">
              In-House baseball has <strong className="text-foreground">no tryouts</strong>. Every child who registers gets to play on a team.
              Teams are balanced by the player agent to ensure fair, competitive games.
            </p>
            <div className="mt-6 grid gap-2.5 md:grid-cols-3">
              {[
                ["No Tryouts", "Everyone makes a team"],
                ["All Skill Levels", "Beginners to experienced"],
                ["Fair Play", "Balanced teams"],
              ].map(([title, line]) => (
                <div key={title} className="v1-tile">
                  <p className="v1-display v1-d4 !text-white">{title}</p>
                  <p className="mt-1">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions. */}
        <section className="on-paper bg-background py-10 lg:py-16" aria-labelledby="faq">
          <div className="v1-wrap lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
            <h2 id="faq" className="v1-display v1-d3">Frequently Asked Questions</h2>
            {isLoading ? (
              <div className="mt-6 space-y-4 lg:mt-0">
                {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
              </div>
            ) : (
              <Accordion type="single" collapsible className="v1-faq mt-4 border-t border-border lg:mt-0" data-testid="registration-faq">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={String(faq.id)}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </section>

        {/* Stay connected. */}
        <section aria-labelledby="stay-connected" className="py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="stay-connected" className="v1-display v1-d3">Stay Connected</h2>
            <p className="mt-3 max-w-[62ch] text-muted-foreground">
              {registrationMessage.replace(/\.$/, "")}. Here's how to stay involved with CDBL.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <LinkTile to="/schedule" title="Game Schedule" line="Find upcoming games and field assignments" />
              <LinkTile to="/in-house/teams" title="Find Your Team" line="See team rosters and divisions" />
              <LinkTile to="/volunteer" title="Volunteer" line="Help make the season great for everyone" />
            </div>

            <div className="mt-10 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-8">
              <RegisterButton className="btn-lg w-full lg:w-auto" />
              <SportsConnectSteps layout="stack" className="mt-4 lg:mt-0" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Registration;
