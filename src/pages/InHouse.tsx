import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DateRows from "@/components/brand/DateRows";
import { InHouseDivisionRows } from "@/components/brand/InHouseAgeCards";
import InHouseTeamTiles from "@/components/brand/InHouseTeamTiles";
import LinkTile from "@/components/brand/LinkTile";
import PageHero from "@/components/brand/PageHero";
import PhotoSection from "@/components/brand/PhotoSection";
import RegisterButton from "@/components/brand/RegisterButton";
import { PHOTOS } from "@/components/brand/photos";
import { IN_HOUSE_WEEKLY, inHouseAgeSpanShort, inHouseKickoffDates, inHouseRegistrationRangeShort, inHouseSeasonShort } from "@/config/season2027";

/** In-House has one job: explain the program. Fees and the sign-up steps are on Registration; the full date list is on Schedule. */
const InHouse = () => {
  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero photo={PHOTOS.park} heading="In-House Program">
          <p className="v1-dek">
            Where every child plays, learns, and loves the game. Recreational baseball for ages <span className="whitespace-nowrap">{inHouseAgeSpanShort}</span> using MLB team names.
          </p>
          <RegisterButton className="btn-lg mt-6 w-full sm:w-auto" />
        </PageHero>

        {/* Why In-House. */}
        <section aria-labelledby="why" className="py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="why" className="v1-display v1-d3">Why In-House?</h2>
            <ul className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-7 lg:grid-cols-4 lg:gap-4">
              {["No tryouts.", "Everyone plays.", "The fee includes a jersey and hat.", "Games are on CDBL fields."].map((fact) => (
                <li key={fact} className="v1-tile !text-white font-semibold leading-snug">{fact}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Divisions and team names. */}
        <section aria-labelledby="teams-divisions" className="border-t border-border py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="teams-divisions" className="v1-display v1-d3">Teams & Divisions</h2>
            <InHouseDivisionRows className="mt-5 lg:mt-7" />
            <InHouseTeamTiles className="mt-6 lg:mt-8" />
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link to="/in-house/teams" className="btn-outline">View Teams</Link>
              <Link to="/registration" className="btn-outline">Registration info</Link>
            </div>
          </div>
        </section>

        {/* What to expect: three key dates here, the full list on Schedule. */}
        <section aria-label="What to Expect" className="lg:pb-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-6">
            <PhotoSection photo={PHOTOS.chalkLine} heading="What to Expect" className="min-h-[220px] lg:min-h-[300px] lg:rounded-[10px]" />
            <div className="flex flex-col justify-center">
              <DateRows items={inHouseKickoffDates} size="tall" className="lg:rounded-[10px]" />
              <div className="px-4 lg:px-0">
                <Link to="/schedule" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                  See all 2027 dates <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="v1-wrap mt-6 grid gap-2.5 lg:grid-cols-2 lg:gap-6">
            <div className="v1-tile">
              <h3 className="v1-display v1-d4">2027 season: {inHouseSeasonShort}</h3>
              <p className="mt-4 font-semibold !text-white">Typical week, by division</p>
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
