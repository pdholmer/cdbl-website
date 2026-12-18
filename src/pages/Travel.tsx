import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LinkTile from "@/components/brand/LinkTile";
import RegisterButton from "@/components/brand/RegisterButton";
import RocketsPanel from "@/components/brand/RocketsPanel";
import {
  travelGamesLine,
  travelPracticesLine,
  travelTryoutDatesLine,
  travelAgeSpanDash,
  travelTryoutState,
  travelTryoutSignUpOpensLine,
  travelWinterTrainingLine,
} from "@/config/season2027";

/** Before June 1 the page says when sign-up opens instead of offering the button; after the last tryout day it shows neither. */
const TryoutSignUp = ({ className = "" }: { className?: string }) => {
  const state = travelTryoutState();
  if (state === "open") return <RegisterButton className={className} />;
  if (state === "over") return null;
  return <p className={`v1-label inline-flex min-h-11 items-center ${className}`} data-testid="tryout-sign-up-opens">{travelTryoutSignUpOpensLine}</p>;
};

const Travel = () => {
  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        {/* Page top: the one rocket on this page. */}
        <RocketsPanel heading="CDBL Rockets" headingLevel="h1" page>
          <p className="v1-dek">Travel baseball building the pipeline to Burlington Central High School and beyond.</p>
          <p className="mt-4 max-w-[46ch] font-semibold">Tryouts required. Ages {travelAgeSpanDash}. {travelTryoutDatesLine}</p>
          <div className="mt-6 flex flex-col gap-x-5 gap-y-2.5 sm:flex-row sm:items-center">
            <Link to="/travel/registration" className="btn-white">Tryout info</Link>
            <TryoutSignUp />
          </div>
        </RocketsPanel>

        <section aria-label="Travel pages" className="py-6 lg:py-10">
          <div className="v1-wrap grid gap-2.5 sm:grid-cols-3 lg:gap-6">
            <LinkTile to="/travel/registration" title="Tryouts & Registration" line="Dates, eligibility & process" />
            <LinkTile to="/schedule" title="Schedule" line="View games, practices & events" />
            <LinkTile to="/travel/faq" title="Travel FAQ" line="Common questions answered" />
          </div>
        </section>

        <section aria-labelledby="future-rockets" className="border-t border-border py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="future-rockets" className="v1-display v1-d3">Building Future Rockets</h2>
            <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">
              Our travel program creates a direct pipeline to Burlington Central High School (District 301).
            </p>
          </div>
        </section>

        <section aria-labelledby="competitive" className="border-t border-border py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="competitive" className="v1-display v1-d3">What Makes Rockets Competitive</h2>
            <div className="mt-5 grid gap-2.5 md:grid-cols-2 lg:mt-7 lg:gap-6">
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">Season</h3>
                <p className="mt-2">{travelWinterTrainingLine} {travelGamesLine} {travelPracticesLine}</p>
              </div>
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">Coaching Staff</h3>
                <p className="mt-2">Focus on advanced skill development and game strategy.</p>
              </div>
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">High School Pipeline</h3>
                <p className="mt-2">Direct pathway to Burlington Central High School varsity program.</p>
              </div>
              <div className="v1-tile">
                <h3 className="v1-display v1-d4 text-white">Player Development</h3>
                <p className="mt-2">Advanced training in hitting mechanics, pitching development, defensive positioning, and mental game preparation.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="try-out" className="border-t border-border py-10 lg:py-16">
          <div className="v1-wrap">
            <h2 id="try-out" className="v1-display v1-d3">Ready to try out?</h2>
            <p className="mt-3 text-lg font-semibold">{travelTryoutDatesLine}</p>
            <div className="mt-6 flex flex-col gap-x-5 gap-y-2.5 sm:flex-row sm:items-center">
              <Link to="/travel/registration" className="btn-white">Tryout info</Link>
              <TryoutSignUp />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Travel;
