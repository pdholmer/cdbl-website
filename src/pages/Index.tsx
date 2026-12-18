import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ActionBar from "@/components/brand/ActionBar";
import DateRows from "@/components/brand/DateRows";
import InHouseAgeCards from "@/components/brand/InHouseAgeCards";
import LinkTile from "@/components/brand/LinkTile";
import PhotoSection from "@/components/brand/PhotoSection";
import RocketsPanel from "@/components/brand/RocketsPanel";
import { PHOTOS } from "@/components/brand/photos";
import { SPORTSCONNECT_PORTAL_URL, homeHeroLabel, homeHeroSubline, travelTryoutLine, upcomingKeyDates } from "@/config/season2027";

const SPIRIT_WEAR_URL = "https://strawberrycreekcreations.com/collections/cdbl_spiritwear";
const UMPIRE_SIGNUP_URL = "https://forms.gle/JYC4DrjqxtTqSRF1A";
const UMPIRE_FLYER_URL =
  "https://cdn3.sportngin.com/attachments/document/4dfb-2881317/JVB_Flyer_-_Generic_2026.pdf?_gl=1*1dmueco*_ga*MjkwNjQ3ODgxLjE3NzE5ODUwMTE.#_ga=2.33686177.1627488704.1771985011-290647881.1771985011";
const UMPIRE_SITE_URL = "https://www.fvbumpire.com/jvblues/";

const Index = () => {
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
          <div className="v1-wrap flex min-h-[400px] flex-col justify-center py-12 lg:min-h-[560px] lg:py-20">
            <p className="v1-label">{homeHeroLabel}</p>
            <h1 className="v1-display v1-d1 mt-3 max-w-[4.2em] lg:max-w-none">You're up.</h1>
            <p className="mt-4 max-w-[15rem] text-[1.0625rem] font-medium leading-snug lg:mt-8 lg:max-w-md lg:text-xl">{homeHeroSubline()}</p>
            <div className="mt-8 hidden items-center gap-4 lg:flex">
              <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg">
                Register now <span aria-hidden="true">→</span>
              </a>
              <span className="v1-label">On SportsConnect</span>
            </div>
          </div>
        </section>

        {/* b) Action bar (phones and tablets; the desktop hero carries the same button). */}
        <ActionBar href={SPORTSCONNECT_PORTAL_URL} title="Register now" detail="On SportsConnect" className="lg:hidden" />

        {/* c) Pick by age. */}
        <section className="on-paper bg-muted py-10 lg:py-16" aria-labelledby="pick-by-age">
          <div className="v1-wrap">
            <p className="v1-label text-primary">Step one</p>
            <h2 id="pick-by-age" className="v1-display v1-d3 mt-2">How old is your player?</h2>
            <InHouseAgeCards className="mt-5 lg:mt-7" />
          </div>
        </section>

        {/* d) On deck. */}
        <section aria-label="On deck" className="lg:py-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-2 lg:items-center lg:gap-6">
            <PhotoSection photo={PHOTOS.chalkLine} heading="On deck" className="min-h-[220px] lg:min-h-[340px] lg:rounded-[10px]" />
            <DateRows items={upcomingKeyDates()} className="lg:rounded-[10px]" />
          </div>
        </section>

        {/* e) Rockets Travel and f) New to CDBL. */}
        <section aria-label="Rockets Travel and new families" className="lg:pb-12">
          <div className="lg:v1-wrap lg:grid lg:grid-cols-2 lg:gap-6">
            <RocketsPanel heading="Rockets Travel" label="Ages 8-14" className="lg:rounded-[10px]">
              <p className="mt-4 max-w-md text-[1.0625rem] leading-snug">
                Our travel program for experienced players looking to compete at the next level. Tryouts required. Pipeline to Burlington Central High School baseball.
              </p>
              <p className="mt-3 max-w-md font-semibold leading-snug">{travelTryoutLine}</p>
              <Link to="/travel" className="btn-white mt-6">Learn More</Link>
            </RocketsPanel>
            <PhotoSection
              photo={PHOTOS.park}
              to="/new-to-cdbl"
              label="First season?"
              heading="New to CDBL? Start here."
              headingSize="v1-d3"
              className="min-h-[260px] lg:min-h-[340px] lg:rounded-[10px]"
            />
          </div>
        </section>

        {/* g) Everything else on Home. */}
        <section aria-label="More from CDBL" className="py-4 lg:pb-12 lg:pt-0">
          <div className="v1-wrap grid grid-cols-2 gap-2.5 lg:grid-cols-3">
            <LinkTile to="/schedule" title="Schedule" line="View game schedules and dates" />
            <LinkTile to="/volunteer" title="Coach or volunteer" line="Get involved and volunteer opportunities" />
            <LinkTile href="#umpires" title="Junior Blues umpires" line="Join the Junior Blues and become part of the game" />
            <LinkTile to="/sponsors" title="Sponsors" line="Our league sponsors and partners" />
            <LinkTile to="/board" title="Board" line="Meet our board and leadership team" />
            <LinkTile to="/fields" title="Fields" line="Field locations and maps" />
          </div>
        </section>

        {/* Home copy with no page of its own yet: umpire program, welcome note, spirit wear. */}
        <section id="umpires" aria-labelledby="umpires-heading" className="scroll-mt-20 pb-4 lg:pb-12">
          <div className="v1-wrap">
            <div className="rounded-[10px] bg-card p-5 md:p-8" style={{ background: "var(--v1-slate-tile)", boxShadow: "var(--v1-tile-edge)" }}>
              <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
                <div>
                  <h2 id="umpires-heading" className="v1-display v1-d3">Youth Umpire Program</h2>
                  <p className="mt-3 font-semibold">Calling All Future Umpires!</p>
                  <p className="mt-2 max-w-[62ch]">
                    The Fox Valley Blues Umpires Association's Junior Blues (JVB) youth umpire program is recruiting dedicated boys and girls ages 13–18 who love baseball and softball.
                  </p>
                  <p className="mt-2 max-w-[62ch] text-muted-foreground">
                    Junior Blues umpires are paid per game, get training, stay part of the game, and build leadership and teamwork skills.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-2.5 lg:mt-0">
                  <a href={UMPIRE_SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Sign Up Now</a>
                  <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
                    <a href={UMPIRE_FLYER_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">Download Flyer</a>
                    <a href={UMPIRE_SITE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">Visit FVB Website</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="About CDBL and spirit wear" className="pb-10 pt-6 lg:pb-16 lg:pt-0">
          <div className="v1-wrap grid gap-10 lg:grid-cols-2 lg:gap-6">
            <div>
              <h2 className="v1-display v1-d3">Welcome to CDBL</h2>
              <p className="mt-3 max-w-[62ch] text-muted-foreground">
                The Central District Baseball League has served Burlington & Plato Center, IL since 1987 — a 501(c)(3) non-profit committed to skill development, teamwork, and the pure joy of baseball.
              </p>
              <p className="mt-3 max-w-[62ch] text-muted-foreground">
                Whether your child is just starting out or ready to compete at the travel level, CDBL has a program built for every player.
              </p>
              <Link to="/about" className="btn-outline mt-5">Learn More About CDBL <span aria-hidden="true">→</span></Link>
            </div>
            <div>
              <h2 className="v1-display v1-d3">CDBL Spirit Wear</h2>
              <p className="mt-3 max-w-[62ch] text-muted-foreground">Show your Rockets pride with official CDBL merchandise.</p>
              <p className="mt-3 max-w-[62ch] font-semibold">
                64+ products. <span className="font-normal text-muted-foreground">10% of every order funds the league.</span>
              </p>
              <a href={SPIRIT_WEAR_URL} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">Shop CDBL Spirit Wear</a>
              <p className="v1-small mt-4 text-muted-foreground">Official merchandise provided by Strawberry Creek Creations</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
