import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import fieldSmall from "@/assets/daylight-hero-field-1200.webp.asset.json";
import fieldLarge from "@/assets/daylight-hero-field-2400.webp.asset.json";
import { HOME_KEY_DATES, inHouseRegistrationMessage } from "@/config/season2027";

/** One static homepage hero. Headline and key dates follow the shared dates file. */
const Hero = () => {
  return (
    <div className="daylight-home-hero">
      <section className="daylight-photo-hero">
        <img src={fieldLarge.url} srcSet={`${fieldSmall.url} 1200w, ${fieldLarge.url} 2400w`} sizes="100vw" width={2400} height={1600} fetchPriority="high" alt="Baseball field in morning sunlight" className="daylight-hero-image" />
        <div className="daylight-hero-shade" aria-hidden="true" />
        <div className="container daylight-hero-content">
          <div className="daylight-hero-copy min-w-0">
          <h1 className="mb-8 break-words">{inHouseRegistrationMessage()}</h1>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button asChild size="lg" className="daylight-hero-primary font-semibold text-base px-6 py-3">
              <Link to="/registration">Registration info</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="daylight-hero-secondary font-semibold text-base px-6 py-3"
            >
              <Link to="/new-to-cdbl">New to CDBL?</Link>
            </Button>
          </div>
        </div>

        </div>
      </section>
      <div className="daylight-dates-band text-primary-foreground" data-testid="home-key-dates">
        <div className="container">
        {/* Scoreboard strip: 2x2 on phones, one row from tablets up. */}
        <dl className="grid grid-cols-2 md:grid-cols-4">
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
      </div>
    </div>
  );
};

export default Hero;
