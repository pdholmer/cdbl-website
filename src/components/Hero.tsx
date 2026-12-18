import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BaseballDiamond from "@/components/graphics/BaseballDiamond";
import SeamStitch from "@/components/graphics/SeamStitch";
import KeyDatesScoreboard from "@/components/KeyDatesScoreboard";
import { SPORTSCONNECT_PORTAL_URL, inHouseRegistrationMessage } from "@/config/season2027";

/** One static, type-led homepage hero. Headline and key dates follow the shared dates file. */
const Hero = () => {
  return (
    <div className="type-hero" data-testid="home-hero">
      <div className="container py-12 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="min-w-0">
            <h1 className="hero-display break-words">{inHouseRegistrationMessage()}</h1>
            <SeamStitch className="mt-6 block w-64" />
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
              <Button asChild size="lg" className="rounded-pill bg-primary px-7 text-base font-semibold text-primary-foreground hover:bg-primary/90">
                <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer">Register on SportsConnect</a>
              </Button>
              <Link to="/registration" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                Registration info
              </Link>
            </div>
          </div>
          <BaseballDiamond className="w-full max-w-[520px] justify-self-center lg:justify-self-end" />
        </div>
        <KeyDatesScoreboard className="mt-12 md:mt-16" />
      </div>
    </div>
  );
};

export default Hero;
