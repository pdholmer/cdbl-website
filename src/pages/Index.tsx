import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArrowRow from "@/components/brand/ArrowRow";
import DateRows from "@/components/brand/DateRows";
import InHouseAgeCards from "@/components/brand/InHouseAgeCards";
import RegisterButton from "@/components/brand/RegisterButton";
import RocketsPanel from "@/components/brand/RocketsPanel";
import { PHOTOS } from "@/components/brand/photos";
import { homeHeroBody, homeHeroLabel, homeInHouseLine, homeTravelLine, nextSeasonDates } from "@/config/season2027";

/** The Junior Blues youth umpire program, run by the Fox Valley Blues Umpires Association. */
const JUNIOR_BLUES_URL = "https://www.fvbumpire.com/jvblues/";

/**
 * Home has one job: get a family to the right next step. Sections, in order:
 * hero, age cards, the two programs, the next dates, ways to help. Nothing else.
 */
const Index = () => {
  const nextDates = nextSeasonDates(3);

  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        {/* a) Hero: the ball on black. */}
        <section className="v1-hero" data-testid="home-hero">
          <img
            src={PHOTOS.ball.src}
            srcSet={PHOTOS.ball.srcSet}
            sizes="(min-width: 1024px) 900px, 160vw"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <div className="v1-wrap flex min-h-[440px] flex-col justify-center py-10 lg:min-h-[600px] lg:py-20">
            <p className="v1-label">{homeHeroLabel}</p>
            <h1 className="v1-display v1-d1 mt-3 max-w-[4.2em] lg:max-w-none">You're up.</h1>
            <p className="mt-4 max-w-[17rem] text-[1.0625rem] font-medium leading-snug lg:mt-8 lg:max-w-lg lg:text-xl">{homeHeroBody()}</p>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row lg:mt-9 lg:gap-4">
              <RegisterButton label="Register for 2027" mark="arrow" className="btn-lg max-[399px]:!px-3" />
              <Link to="/new-to-cdbl" className="btn-outline btn-lg bg-black/60 max-[399px]:!px-3 max-[399px]:!text-[0.875rem]">New to CDBL? Start here</Link>
            </div>
          </div>
        </section>

        {/* b) Pick by age: the one light block on the page. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="six-divisions">
          <div className="v1-wrap">
            <p className="v1-label text-primary">Pick your player's age</p>
            <h2 id="six-divisions" className="v1-display v1-d3 mt-2">Six divisions.</h2>
            <InHouseAgeCards className="mt-5 lg:mt-7" />
            <p className="mt-4 text-[0.9375rem] text-muted-foreground lg:mt-5">Tap your age to register. SportsConnect places your player and shows the final total.</p>
          </div>
        </section>

        {/* c) The two programs, as equal cards. */}
        <section className="py-10 lg:py-16" aria-labelledby="which-program">
          <div className="v1-wrap">
            <p className="v1-label text-muted-foreground">Two ways to play</p>
            <h2 id="which-program" className="v1-display v1-d3 mt-2">Which program?</h2>
            <div className="mt-5 grid gap-2.5 lg:mt-7 lg:grid-cols-2 lg:gap-6">
              <div className="v1-photo v1-program" data-testid="in-house-card">
                <img src={PHOTOS.park.src} srcSet={PHOTOS.park.srcSet} sizes="(min-width: 1024px) 600px, 100vw" alt="" loading="lazy" decoding="async" />
                <div className="v1-photo-text">
                  <h3 className="v1-display v1-d4">In-House league</h3>
                  <p className="mt-2 leading-snug">{homeInHouseLine}</p>
                  <Link to="/in-house" className="btn-outline mt-5">How it works <span aria-hidden="true">→</span></Link>
                </div>
              </div>
              <RocketsPanel heading="Rockets Travel" headingLevel="h3" headingSize="v1-d4" className="v1-program">
                <p className="mt-2 leading-snug">{homeTravelLine}</p>
                <Link to="/travel" className="btn-white mt-5 self-start">Tryout info <span aria-hidden="true">→</span></Link>
              </RocketsPanel>
            </div>
          </div>
        </section>

        {/* d) Next dates and e) ways to help: side by side on desktop. */}
        <section className="pb-12 lg:pb-20" aria-label="Next dates and ways to get involved">
          <div className="v1-wrap grid gap-10 lg:grid-cols-2 lg:gap-6">
            {nextDates.length > 0 && (
              <div>
                <p className="v1-label text-muted-foreground">Coming up</p>
                <h2 className="v1-display v1-d3 mt-2">Next dates.</h2>
                <DateRows items={nextDates} size="tall" className="mt-5 rounded-[10px] lg:mt-7" />
                <Link to="/schedule" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                  See all 2027 dates <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
            <div>
              <p className="v1-label text-muted-foreground">Get involved</p>
              <h2 className="v1-display v1-d3 mt-2">It takes a league.</h2>
              <div className="mt-5 overflow-hidden rounded-[10px] lg:mt-7">
                <ArrowRow to="/volunteer" title="Coach or volunteer" line="Every team needs parents. No experience needed." />
                <ArrowRow href={JUNIOR_BLUES_URL} title="Junior Blues umpires" line="Ages 13 to 18. Paid per game, trained." />
                <ArrowRow to="/sponsors" title="Sponsor a team" line="Put your business on the field." />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
