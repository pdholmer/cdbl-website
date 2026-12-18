import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DateRows from "@/components/brand/DateRows";
import ExternalMark from "@/components/brand/ExternalMark";
import PageHero from "@/components/brand/PageHero";
import PhotoSection from "@/components/brand/PhotoSection";
import { PHOTOS } from "@/components/brand/photos";
import { IN_HOUSE_FEES_2027, SEASON_2027, schedulePendingMessage, shortMonthDay } from "@/config/season2027";

const TEAM_SCHEDULE_URL = "https://leagues.bluesombrero.com/Default.aspx?tabid=2121019";

/** "Ages 13-18" for a pair of divisions, read from the season config. */
const agesFor = (first: string, last: string) => {
  const low = IN_HOUSE_FEES_2027.find((d) => d.key === first)?.ages.split("-")[0];
  const high = IN_HOUSE_FEES_2027.find((d) => d.key === last)?.ages.split("-")[1];
  return `Ages ${low}-${high}`;
};

const GROUPS = [
  {
    title: `T-Ball & Pinto (${agesFor("tball", "pinto")})`,
    times: ["Weekdays: 6:00 PM - 7:30 PM", "Saturdays: 9:00 AM - 12:00 PM"],
    season: "12-14 games (April - June)",
    location: "Plato Center Fields",
  },
  {
    title: `Mustang & Bronco (${agesFor("mustang", "bronco")})`,
    times: ["Weekdays: 6:00 PM - 8:00 PM", "Saturdays: 9:00 AM - 3:00 PM"],
    season: "16-18 games (April - July)",
    location: "Plato Center Fields",
  },
  {
    title: `Pony & Colt (${agesFor("pony", "colt")})`,
    times: ["Weekdays: 6:30 PM - 9:00 PM", "Weekends: Variable"],
    season: "18-20 games (April - July)",
    location: "Stonebrook Fields",
  },
];

const InHouseSchedule = () => {
  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero heading="In-House League Schedule">
          <p className="v1-dek">View game schedules and important dates for all In-House divisions.</p>
          <a href={TEAM_SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 !whitespace-normal py-2 text-center">
            View Full Schedule on SportsConnect <ExternalMark />
          </a>
        </PageHero>

        <section aria-label="Important Dates - 2027 Season" className="lg:pb-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-2 lg:items-center lg:gap-6">
            <PhotoSection photo={PHOTOS.chalkLine} heading="Important Dates - 2027 Season" headingSize="v1-d3" className="min-h-[220px] lg:min-h-[300px] lg:rounded-[10px]" />
            <DateRows
              className="lg:rounded-[10px]"
              items={[
                { date: shortMonthDay(SEASON_2027.draftDay), label: "Draft Day: In-House teams are drafted" },
                { date: shortMonthDay(SEASON_2027.practicesBegin), label: "Practices begin: In-House practices start" },
                { date: shortMonthDay(SEASON_2027.openingDay), label: "Opening Day: Parade and first games", openingDay: true },
              ]}
            />
          </div>
        </section>

        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="by-division">
          <div className="v1-wrap">
            <h2 id="by-division" className="v1-display v1-d3">Game Schedules by Division</h2>
            <p className="mt-3 max-w-[62ch] text-muted-foreground">
              {schedulePendingMessage} Typical game times by division are shown below.
            </p>

            <div className="mt-6 grid gap-3 md:grid-cols-3 lg:gap-4">
              {GROUPS.map((group) => (
                <article key={group.title} className="rounded-[10px] bg-card p-5" style={{ boxShadow: "var(--v1-shadow-card)" }}>
                  <h3 className="v1-display v1-d4">{group.title}</h3>
                  <dl className="mt-4 space-y-3">
                    <div>
                      <dt className="v1-label text-primary">Game Times</dt>
                      {group.times.map((t) => <dd key={t} className="text-muted-foreground">{t}</dd>)}
                    </div>
                    <div>
                      <dt className="v1-label text-primary">Season Length</dt>
                      <dd className="text-muted-foreground">{group.season}</dd>
                    </div>
                    <div>
                      <dt className="v1-label text-primary">Locations</dt>
                      <dd className="text-muted-foreground">{group.location}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="team-schedule" className="py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="team-schedule" className="v1-display v1-d3">View Your Team Schedule</h2>
            <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">
              Once the season begins, you can view your team's complete schedule, game results, and standings on SportsConnect.
            </p>
            <a href={TEAM_SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
              Access SportsConnect <ExternalMark />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InHouseSchedule;
