import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ageRange } from "@/components/brand/AgeCard";
import ExternalMark from "@/components/brand/ExternalMark";
import InHouseTeamTiles from "@/components/brand/InHouseTeamTiles";
import PageHero from "@/components/brand/PageHero";
import {
  IN_HOUSE_FEES_2027,
  feeLabel,
  inHouseRegistrationRangeShort,
  inHouseRegistrationUrl,
  inHouseSeasonLine,
  inHouseWeeklyFor,
  teamsPendingMessage,
} from "@/config/season2027";

/** What each division is like. Ages, play type and fee come from the season config. */
const DESCRIPTIONS: Record<string, string> = {
  tball: "Introduction to baseball fundamentals with emphasis on fun and learning. Players hit off a tee, learn basic throwing and fielding skills.",
  pinto: "Coach pitch baseball developing hitting and fielding skills. Games typically weeknights (6pm) and Saturdays.",
  mustang: "Player pitch baseball with focus on game strategy, teamwork, and advanced fundamentals. Pitch counts enforced for player safety.",
  bronco: "Player pitch baseball building on Mustang, with focus on game strategy, teamwork, and advanced fundamentals. Pitch counts enforced for player safety.",
  pony: "Advanced skills with increased competitive play. Strict pitch counts and proper mechanics emphasized.",
};

const InHouseTeams = () => {
  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero heading="In-House Teams & Divisions">
          <p className="v1-dek">
            Recreational baseball organized by age. T-Ball plays in CDBL-branded jerseys with minor league team hats; Pinto and above wear MLB team names.
          </p>
        </PageHero>

        <section aria-label="2027 teams" className="pb-8 lg:pb-12">
          <div className="v1-wrap">
            <div className="v1-tile">
              <p className="v1-display v1-d4 !text-white">{teamsPendingMessage}</p>
              <p className="mt-1">2027 In-House registration runs {inHouseRegistrationRangeShort}.</p>
            </div>
          </div>
        </section>

        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="divisions">
          <div className="v1-wrap">
            <h2 id="divisions" className="v1-display v1-d3">In-House League Divisions</h2>
            <p className="mt-3 max-w-[62ch] text-muted-foreground">
              Our In-House program features recreational teams organized by age division. Teams are formed based on age, skill level, and availability to ensure balanced, competitive play.
            </p>
            <p className="mt-3 max-w-[62ch] font-semibold">2027 season: {inHouseSeasonLine}</p>
            <Link to="/new-to-cdbl" className="btn-outline mt-4">New to CDBL? Start Here</Link>

            {/* Same structure in every card: age band, name, fee, weekly load, one link to register. */}
            <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4" data-testid="division-cards">
              {IN_HOUSE_FEES_2027.map((d) => (
                <article key={d.key} className="v1-age-card">
                  <div className="v1-age-band flex items-end justify-between gap-3">
                    <span className="v1-display v1-d3">{ageRange(d.ages)}</span>
                    <span className="v1-label pb-1.5">{d.format}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="v1-display v1-d4">{d.name} Division</h3>
                      <span className="v1-display v1-d4 v1-age-fee">{feeLabel(d.fee)}</span>
                    </div>
                    <dl className="mt-3 text-[0.9375rem]">
                      <dt className="v1-label text-muted-foreground">Time commitment</dt>
                      <dd className="mt-0.5">{inHouseWeeklyFor(d.name)} per week</dd>
                    </dl>
                    {DESCRIPTIONS[d.key] && <p className="mt-3 text-[0.9375rem] text-muted-foreground">{DESCRIPTIONS[d.key]}</p>}
                    <a
                      href={inHouseRegistrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 font-semibold text-primary underline underline-offset-4"
                      aria-label={`${d.name}: Register on SportsConnect (opens in a new tab)`}
                    >
                      Register on SportsConnect <ExternalMark />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="team-names" className="py-10 lg:py-16">
          <div className="v1-wrap lg:grid lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="team-names" className="v1-display v1-d3">How Team Names & Uniforms Work</h2>
              <p className="mt-3 max-w-[62ch] text-muted-foreground">
                Players and coaches don't pick their team — assignments are made each season to keep divisions balanced.
              </p>
              <InHouseTeamTiles className="mt-6" />
            </div>
            <div className="mt-6 grid content-start gap-2.5 lg:mt-0">
              <div className="v1-tile">
                <h3 className="v1-display v1-d4">T-Ball</h3>
                <p className="mt-2">CDBL-branded jerseys paired with minor league team hats that match each team's color-way.</p>
              </div>
              <div className="v1-tile">
                <h3 className="v1-display v1-d4">Pinto & Above</h3>
                <p className="mt-2">
                  Teams are named after Major League Baseball clubs — Cardinals, Cubs, Dodgers, Yankees, Red Sox, and more — with matching jerseys and hats.
                </p>
              </div>
              <Link to="/in-house" className="btn-outline justify-self-start">Learn About In-House</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InHouseTeams;
