import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroSchedule from "@/assets/hero-schedule.jpg";
import { SEASON_2027, inHouseRegistrationMessage, monthDay } from "@/config/season2027";

/** One static homepage hero. The headline follows the registration dates in the shared dates file. */
const Hero = () => {
  return (
    <section
      className="relative min-h-[320px] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[480px] py-16 md:py-24 text-primary-foreground overflow-hidden bg-cover bg-center sm:bg-center md:bg-[65%_center] flex items-center"
      style={{
        backgroundImage: `linear-gradient(to right, hsla(215, 100%, 26%, 0.92) 0%, hsla(215, 100%, 26%, 0.55) 60%, hsla(201, 63%, 56%, 0.15) 100%), url('${heroSchedule}')`,
      }}
    >
      <div className="container relative z-10">
        <div className="max-w-3xl min-w-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight text-balance break-words">
            {inHouseRegistrationMessage()}
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 leading-relaxed opacity-95">
            Draft Day {monthDay(SEASON_2027.draftDay)}. Practices {monthDay(SEASON_2027.practicesBegin)}. Opening Day {monthDay(SEASON_2027.openingDay)}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button
              variant="default"
              size="lg"
              asChild
              className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold text-base px-6 py-3"
            >
              <Link to="/registration">Registration info</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-carolina hover:border-white font-semibold text-base px-6 py-3"
            >
              <Link to="/new-to-cdbl">New to CDBL?</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
