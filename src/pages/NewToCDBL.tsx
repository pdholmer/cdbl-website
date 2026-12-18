import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/brand/PageHero";
import ProgramComparison from "@/components/brand/ProgramComparison";
import RegisterButton from "@/components/brand/RegisterButton";
import { PHOTOS } from "@/components/brand/photos";
import DivisionFinder from "@/components/DivisionFinder";
import cdblLogo from "@/assets/cdbl-logo-main.png";
import { IN_HOUSE_WEEKLY, SEASON_2027, fullDate, inHouseChampionshipLabel, inHouseRegistrationRangeShort, inHouseTournamentDates } from "@/config/season2027";

/** What a first season looks like, in order. */
const TIMELINE = [
  {
    title: "Register Your Child",
    body: <>Complete online registration through SportsConnect between {inHouseRegistrationRangeShort.replace(" to ", " and ")}.</>,
    link: { to: "/registration", label: "Registration Info" },
  },
  {
    title: "Draft Day & Team Assignment",
    body: <><strong>{fullDate(SEASON_2027.draftDay)}:</strong> Coaches draft teams. You'll be notified of your child's team and coach by email.</>,
  },
  {
    title: "First Team Practice",
    body: (
      <>
        <strong>{fullDate(SEASON_2027.practicesBegin)}:</strong> Practices begin. Your coach will contact you with practice schedule and team details. Meet your teammates and get ready for the season!
      </>
    ),
  },
  {
    title: "Opening Day & Season",
    body: (
      <>
        <strong>{fullDate(SEASON_2027.openingDay)}:</strong> Opening Day. The season ends with the In-House Tournament {inHouseTournamentDates} and the {inHouseChampionshipLabel}.
      </>
    ),
  },
];

/** What to expect: every tile has the same shape (title, one line, a short list, an optional closing line). */
const EXPECT: { title: string; intro: ReactNode; items: ReactNode[]; outro?: string }[] = [
  {
    title: "Equipment Needs",
    intro: <><strong>CDBL Provides:</strong> Jersey, hat, team equipment. <strong>You Provide:</strong></>,
    items: [
      "Baseball glove (appropriate for age)",
      "Batting helmet (face guard optional)",
      "Baseball pants",
      "Cleats (no metal under age 13)",
      "Athletic cup (recommended for all players)",
      "Water bottle",
      "Bat (optional, can use team bats)",
    ],
  },
  {
    title: "Practice & Game Schedule",
    intro: "Typical weekly schedule varies by division:",
    items: IN_HOUSE_WEEKLY.map((w) => <><strong>{w.divisions}:</strong> {w.load}</>),
    outro: "Games typically 6:00pm weeknights or Saturday mornings/afternoons.",
  },
  {
    title: "Parent Volunteer Duties",
    intro: "All families are asked to help out:",
    items: ["2 concession stand shifts per season", "Help at 1 league event (Opening Day, field cleanup, fundraiser)", "Optional: Coaching, team parent, scorekeeper"],
    outro: "Sign-ups coordinated by your team coach.",
  },
  {
    title: "Playing Time Policy",
    intro: "CDBL is committed to fair play:",
    items: ["Every player plays at least 3 innings per game", "Positions rotated throughout season", "No player sits out consecutive innings", "Emphasis on development over winning"],
  },
  {
    title: "Picture Day & Events",
    intro: "Special events throughout the season:",
    items: ["Team & individual photos (Spring)", "Opening Day ceremonies", "All-Star games", "End-of-season celebration", "Spirit Wear sales throughout season"],
  },
  {
    title: "Sportsmanship & Conduct",
    intro: "We emphasize respect and integrity:",
    items: ["Zero tolerance for unsportsmanlike conduct", "Respect for umpires, coaches, opponents", "Positive encouragement only", "Code of Conduct for players & parents"],
  },
];

const NewToCDBL = () => {
  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero photo={PHOTOS.park} heading="New to CDBL?">
          <p className="v1-dek">Everything you need to know to get started with your child's baseball journey.</p>
          <button type="button" className="btn-outline mt-6 bg-black/60" onClick={() => window.print()}>
            Print Getting Started Checklist
          </button>
        </PageHero>

        {/* Hidden print-only checklist */}
        <div id="print-checklist" className="hidden print:block p-8 font-sans text-black max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6 border-b-2 border-black pb-4">
            <img src={cdblLogo} alt="CDBL Logo" className="h-16 w-auto" />
            <div>
              <h1 className="text-2xl font-bold">2027 Getting Started Checklist</h1>
              <p className="text-sm">Central District Baseball League · cdbaseball.org</p>
            </div>
          </div>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Key Dates</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li>☐ <strong>{fullDate(SEASON_2027.inHouseRegistrationOpens)}:</strong> Registration opens</li>
            <li>☐ <strong>{fullDate(SEASON_2027.inHouseRegistrationCloses)}:</strong> Registration closes</li>
            <li>☐ <strong>{fullDate(SEASON_2027.draftDay)}:</strong> Draft Day</li>
            <li>☐ <strong>{fullDate(SEASON_2027.practicesBegin)}:</strong> Practices begin</li>
            <li>☐ <strong>{fullDate(SEASON_2027.openingDay)}:</strong> Opening Day</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Equipment Checklist</h2>
          <p className="text-sm mb-1"><strong>CDBL Provides:</strong> Jersey, hat, team equipment</p>
          <p className="text-sm mb-1"><strong>You Provide:</strong></p>
          <ul className="mb-4 space-y-1 text-sm ml-4">
            <li>☐ Baseball glove (appropriate for age)</li>
            <li>☐ Batting helmet (face guard optional)</li>
            <li>☐ Baseball pants</li>
            <li>☐ Cleats (no metal under age 13)</li>
            <li>☐ Athletic cup (recommended for all players)</li>
            <li>☐ Water bottle</li>
            <li>☐ Bat (optional — team bats available)</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Volunteer Duties</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li>☐ 2 concession stand shifts per season</li>
            <li>☐ Help at 1 league event (Opening Day, field cleanup, or fundraiser)</li>
            <li>☐ Optional: Coaching, team parent, scorekeeper roles</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Key Contacts</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li><strong>League Communications:</strong> Communications@cdbaseball.org</li>
            <li><strong>Website:</strong> cdbaseball.org</li>
          </ul>

          <p className="text-xs text-gray-500 mt-8 border-t pt-2">
            Central District Baseball League — 2027 Season · cdbaseball.org
          </p>
        </div>

        {/* Find your division: the one light block. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-label="Find Your Division">
          <div className="v1-wrap">
            <DivisionFinder />
          </div>
        </section>

        {/* In-House vs Travel. */}
        <section className="py-10 lg:py-16" aria-labelledby="compare">
          <div className="v1-wrap">
            <h2 id="compare" className="v1-display v1-d3">In-House vs Travel Baseball</h2>
            <p className="mt-3 max-w-[62ch] text-muted-foreground">
              Not sure which program is right for your child? Here's a quick comparison to help you decide.
            </p>
            <ProgramComparison className="mt-6 lg:mt-8" />
          </div>
        </section>

        {/* Getting started, in order. */}
        <section className="border-t border-border py-10 lg:py-16" aria-labelledby="timeline">
          <div className="v1-wrap">
            <h2 id="timeline" className="v1-display v1-d3">Getting Started Timeline</h2>
            <ol className="mt-5 grid gap-2.5 md:grid-cols-2 lg:mt-7 lg:gap-6">
              {TIMELINE.map((step, i) => (
                <li key={step.title} className="v1-tile flex gap-4">
                  <span className="v1-display v1-d4 w-6 shrink-0 text-white" aria-hidden="true">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="v1-display v1-d4 text-white">{step.title}</h3>
                    <p className="mt-2">{step.body}</p>
                    {step.link && (
                      <Link to={step.link.to} className="btn-outline mt-4">{step.link.label}</Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What to expect. */}
        <section className="border-t border-border py-10 lg:py-16" aria-labelledby="expect">
          <div className="v1-wrap">
            <h2 id="expect" className="v1-display v1-d3">What to Expect</h2>
            <div className="mt-5 grid gap-2.5 md:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-6">
              {EXPECT.map((card) => (
                <div key={card.title} className="v1-tile">
                  <h3 className="v1-display v1-d4 text-white">{card.title}</h3>
                  <p className="mt-3">{card.intro}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {card.items.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                  {card.outro && <p className="mt-3">{card.outro}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staying connected. */}
        <section className="border-t border-border py-10 lg:py-16" aria-labelledby="connected">
          <div className="v1-wrap">
            <h2 id="connected" className="v1-display v1-d3">Staying Connected</h2>
            <div className="mt-5 grid gap-2.5 md:grid-cols-3 lg:mt-7 lg:gap-6">
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">Team Communication</h3>
                <p className="mt-3">
                  Your coach will be your primary contact for team-specific information. They'll communicate practice schedules, game times, rainouts, and team events via email and/or team app.
                </p>
              </div>
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">League Updates</h3>
                <p className="mt-3 [overflow-wrap:anywhere]">
                  Important league-wide announcements (weather cancellations, events, policy updates) will be sent via email to the address you used during registration. Check your spam folder and add Communications@cdbaseball.org to your contacts.
                </p>
              </div>
              <div className="v1-tile flex flex-col">
                <h3 className="v1-display v1-d4 text-white">Questions or Concerns?</h3>
                <p className="mt-3 flex-1">
                  We're here to help! Contact us anytime with questions about registration, rules, or league operations.
                </p>
                <Link to="/contact" className="btn-outline mt-4">Contact CDBL</Link>
              </div>
            </div>
          </div>
        </section>

        {/* One Register button; the sign-up steps are on the Registration page. */}
        <section className="border-t border-border py-10 lg:py-16" aria-labelledby="get-started">
          <div className="v1-wrap">
            <h2 id="get-started" className="v1-display v1-d3">Ready to Get Started?</h2>
            <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">
              Register your child today and join the CDBL family for an unforgettable baseball season!
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <RegisterButton />
              <Link to="/registration" className="btn-outline">Registration Info</Link>
              <Link to="/in-house" className="btn-outline">View Programs</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewToCDBL;
