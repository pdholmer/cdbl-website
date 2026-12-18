import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ActionBar from "@/components/brand/ActionBar";
import DateRows from "@/components/brand/DateRows";
import { InHouseDivisionRows } from "@/components/brand/InHouseAgeCards";
import InHouseTeamTiles from "@/components/brand/InHouseTeamTiles";
import LinkTile from "@/components/brand/LinkTile";
import PageHero from "@/components/brand/PageHero";
import PhotoSection from "@/components/brand/PhotoSection";
import { HandoffBand } from "@/components/brand/SportsConnectSteps";
import { PHOTOS } from "@/components/brand/photos";
import {
  IN_HOUSE_WEEKLY,
  SEASON_2027,
  SEASON_KEY_DATES,
  SPORTSCONNECT_PORTAL_URL,
  inHouseAgeSpanShort,
  inHouseRegistrationRangeShort,
  inHouseSeasonLine,
  inHouseSeasonShort,
} from "@/config/season2027";

const InHouse = () => {
  // The season itself: Draft Day through the Championship.
  const seasonRows = SEASON_KEY_DATES.filter((d) => d.iso >= SEASON_2027.draftDay);

  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero photo={PHOTOS.park} heading="In-House Program">
          <p className="v1-dek">
            Where every child plays, learns, and loves the game. Recreational baseball for ages <span className="whitespace-nowrap">{inHouseAgeSpanShort}</span> using MLB team names.
          </p>
        </PageHero>

        <ActionBar href={SPORTSCONNECT_PORTAL_URL} title="Register now" detail="On SportsConnect" />
        <HandoffBand />

        {/* Divisions and fees. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="fees">
          <div className="v1-wrap">
            <h2 id="fees" className="v1-display v1-d3">2027 fees</h2>
            <InHouseDivisionRows className="mt-5 lg:mt-7" />
          </div>
        </section>

        {/* Why In-House, then the teams. */}
        <section aria-labelledby="why" className="py-10 lg:py-16">
          <div className="v1-wrap lg:grid lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="why" className="v1-display v1-d3">Why In-House?</h2>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {["No tryouts.", "Everyone plays.", "The fee includes a jersey and hat.", "Games are on CDBL fields."].map((fact) => (
                  <li key={fact} className="v1-tile !text-white font-semibold leading-snug">{fact}</li>
                ))}
              </ul>
            </div>
            <div className="mt-10 lg:mt-0">
              <h2 className="v1-display v1-d3">Teams & Divisions</h2>
              <InHouseTeamTiles className="mt-5" />
              <Link to="/in-house/teams" className="btn-outline mt-5">View Teams</Link>
            </div>
          </div>
        </section>

        {/* What to expect. */}
        <section aria-label="What to Expect" className="lg:pb-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-6">
            <PhotoSection photo={PHOTOS.chalkLine} heading="What to Expect" headingSize="v1-d3" className="min-h-[220px] lg:min-h-[340px] lg:rounded-[10px]" />
            <div>
              <DateRows items={seasonRows} className="lg:rounded-[10px]" />
            </div>
          </div>
          <div className="v1-wrap mt-6 grid gap-2.5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-6">
            <div className="v1-tile">
              <h3 className="v1-display v1-d4">2027 season: {inHouseSeasonShort}</h3>
              <p className="mt-2 max-w-[62ch]">{inHouseSeasonLine}</p>
              <p className="mt-4 font-semibold text-white">Typical week, by division</p>
              <ul className="mt-2 space-y-1.5">
                {IN_HOUSE_WEEKLY.map((w) => (
                  <li key={w.divisions}><strong>{w.divisions}:</strong> {w.load}</li>
                ))}
              </ul>
            </div>
            <div className="v1-tile">
              <h3 className="v1-display v1-d4">What's Included</h3>
              <ul className="mt-3 space-y-1.5">
                <li>Official CDBL jersey</li>
                <li>Team hat</li>
                <li>Volunteer coaches</li>
                <li>End-of-season tournament</li>
              </ul>
            </div>
          </div>
        </section>

        {/* The rest of the program. */}
        <section aria-label="Explore the Program" className="py-6 lg:pb-12 lg:pt-0">
          <div className="v1-wrap grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            <LinkTile to="/in-house/teams" title="Teams & Divisions" line="See all divisions and meet your team" />
            <LinkTile to="/volunteer" title="Volunteer" line="Help coach or support the league" />
            <LinkTile to="/in-house/schedule" title="Schedule" line="View game dates and times" />
            <LinkTile to="/in-house/rules" title="Rules & FAQ" line="Division rules and common questions" />
          </div>
        </section>

        <section aria-labelledby="ready" className="border-t border-border py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="ready" className="v1-display v1-d3">Ready to Play Ball?</h2>
            <p className="mt-3 text-lg text-muted-foreground">2027 In-House registration runs {inHouseRegistrationRangeShort}.</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link to="/registration" className="btn-white">Registration info</Link>
              <Link to="/schedule" className="btn-outline">View Schedule</Link>
              <Link to="/new-to-cdbl" className="btn-outline">New to CDBL?</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InHouse;
