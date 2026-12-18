import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DateRows from "@/components/brand/DateRows";
import ExternalMark from "@/components/brand/ExternalMark";
import PageHero from "@/components/brand/PageHero";
import PhotoSection from "@/components/brand/PhotoSection";
import { PHOTOS } from "@/components/brand/photos";
import { SEASON_DATES, gameSchedulesLine } from "@/config/season2027";

const TEAM_SCHEDULE_URL = "https://leagues.bluesombrero.com/Default.aspx?tabid=2121019";

/**
 * Schedule has one job: every 2027 date, in order. This is the only page with the full list.
 * The interactive list of games and practices (src/components/InteractiveSchedule.tsx) is left out
 * until the 2027 game schedule exists; add it back under the dates then.
 */
const Schedule = () => {
  return (
    <div className="on-ink min-h-screen flex flex-col">
      <Header />

      <main className="v1 flex-grow">
        <PageHero heading="League Schedule">
          <p className="v1-dek">Your one-stop view of practices, games, and league events.</p>
        </PageHero>

        {/* Every 2027 date, in calendar order. */}
        <section aria-label="Important Dates - 2027 Season" className="lg:pb-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-stretch lg:gap-6">
            <PhotoSection photo={PHOTOS.chalkLine} heading="Important Dates - 2027 Season" className="min-h-[220px] lg:rounded-[10px]" />
            <DateRows items={SEASON_DATES} className="lg:rounded-[10px]" />
          </div>
        </section>

        {/* Game schedules come later, on SportsConnect. */}
        <section aria-labelledby="team-schedule" className="py-10 lg:pb-16 lg:pt-4">
          <div className="v1-wrap">
            <h2 id="team-schedule" className="v1-display v1-d3">Access Your Team Schedule</h2>
            <p className="mt-3 max-w-[62ch] text-lg font-semibold">{gameSchedulesLine}</p>
            <p className="mt-2 max-w-[62ch] text-lg text-muted-foreground">
              View complete schedules, game results, and standings on SportsConnect once the season begins.
            </p>
            <div className="mt-6 grid gap-2.5 md:grid-cols-3 lg:gap-6">
              <div className="v1-tile flex flex-col">
                <h3 className="v1-display v1-d4">SportsConnect</h3>
                <p className="mt-2 flex-1">Access team schedules, standings, and game results in real-time.</p>
                <a href={TEAM_SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
                  Open SportsConnect <ExternalMark />
                </a>
              </div>
              <div className="v1-tile flex flex-col">
                <h3 className="v1-display v1-d4">Fields & Maps</h3>
                <p className="mt-2 flex-1">Find field locations, directions, and parking information.</p>
                <Link to="/fields" className="btn-outline mt-4">View All Fields</Link>
              </div>
              <div className="v1-tile flex flex-col">
                <h3 className="v1-display v1-d4">Volunteer</h3>
                <p className="mt-2 flex-1">Help make game day special by volunteering for various roles.</p>
                <Link to="/volunteer" className="btn-outline mt-4">Get Involved</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Schedule;
