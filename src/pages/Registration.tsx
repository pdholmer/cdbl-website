import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ActionBar from "@/components/brand/ActionBar";
import DateRows from "@/components/brand/DateRows";
import { InHouseDivisionRows } from "@/components/brand/InHouseAgeCards";
import LinkTile from "@/components/brand/LinkTile";
import PageHero from "@/components/brand/PageHero";
import RegisterButton from "@/components/brand/RegisterButton";
import SportsConnectSteps from "@/components/brand/SportsConnectSteps";
import ExternalMark from "@/components/brand/ExternalMark";
import { PHOTOS } from "@/components/brand/photos";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { usePrograms } from "@/hooks/usePrograms";
import { useAllPrograms } from "@/hooks/useAllPrograms";
import { useFAQs } from "@/hooks/useFAQs";
import {
  SEASON_2027,
  SEASON_DATES,
  SPORTSCONNECT_PORTAL_URL,
  inHouseRegistrationMessage,
  inHouseRegistrationRange,
  shortMonthDay,
  travelTryoutDates,
} from "@/config/season2027";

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

  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero photo={PHOTOS.mound} heading={registrationMessage}>
          <p className="v1-dek">2027 In-House registration runs {inHouseRegistrationRange} on SportsConnect.</p>
        </PageHero>

        <ActionBar href={SPORTSCONNECT_PORTAL_URL} title="Register now" detail="On SportsConnect" />

        {/* Opens and closes, side by side across the full row. */}
        <section aria-label="Registration window" className="py-6 lg:py-10">
          <div className="v1-wrap"><div className="grid grid-cols-2 gap-2.5 lg:gap-6">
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

        {/* The one light block: how to register, then what it costs. The steps appear here and nowhere else. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="fees">
          <div className="v1-wrap">
            <SportsConnectSteps />
            <h2 id="fees" className="v1-display v1-d3 mt-10 lg:mt-14">2027 fees</h2>
            <InHouseDivisionRows fees className="mt-5 lg:mt-7" />
          </div>
        </section>

        {/* Season dates and what the fee covers. */}
        <section aria-labelledby="season-dates" className="py-10 lg:py-16">
          <div className="v1-wrap lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
            <div>
              <h2 id="season-dates" className="v1-display v1-d3">Season Dates</h2>
              <DateRows items={SEASON_DATES} className="mt-5 rounded-[10px]" />
            </div>
            <div className="v1-tile mt-6 lg:mt-0">
              <h3 className="v1-display v1-d4">What's Included</h3>
              <ul className="mt-3 space-y-1.5">
                <li>Official CDBL jersey</li>
                <li>Team hat</li>
                <li>End-of-season tournament</li>
              </ul>
            </div>
          </div>
        </section>

        {/* All players welcome. */}
        <section aria-labelledby="all-welcome" className="pb-10 lg:pb-16">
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
        <section className="border-t border-border py-10 lg:py-16" aria-labelledby="faq">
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
        <section aria-labelledby="stay-connected" className="border-t border-border py-10 lg:py-16">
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

            <RegisterButton className="btn-lg mt-8 w-full sm:w-auto" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Registration;
