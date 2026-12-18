import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HOME_KEY_DATES, inHouseRegistrationMessage } from "@/config/season2027";

/** One static homepage hero. Headline and key dates follow the shared dates file. */
const Hero = () => {
  return (
    <section
      className="relative py-16 md:py-24 text-primary-foreground overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="container">
        <div className="max-w-3xl min-w-0">
          <h1 className="mb-8 break-words">{inHouseRegistrationMessage()}</h1>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-6 py-3">
              <Link to="/registration">Registration info</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary font-semibold text-base px-6 py-3"
            >
              <Link to="/new-to-cdbl">New to CDBL?</Link>
            </Button>
          </div>
        </div>

        {/* Scoreboard strip: 2x2 on phones, one row from tablets up. */}
        <dl className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 border-y border-white/20">
          {HOME_KEY_DATES.map((item, i) => (
            <div
              key={item.label}
              className={[
                "min-w-0 py-4 md:py-6 border-white/20",
                i % 2 === 1 ? "border-l pl-4" : "pr-4",
                i >= 2 ? "border-t md:border-t-0" : "",
                i > 0 ? "md:border-l md:pl-6" : "",
              ].join(" ")}
            >
              <dt className="label-caps text-xs sm:text-sm text-white/90">{item.label}</dt>
              <dd className="mt-2 font-display font-extrabold text-4xl md:text-5xl leading-none tracking-[-0.01em] tabular-nums">
                {item.date}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
