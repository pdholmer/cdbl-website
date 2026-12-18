import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { inHouseFeeRange, travelFeesPendingLine } from "@/config/season2027";
import playerPitching from "@/assets/rockets-pitcher.png";
import inhouseAction from "@/assets/inhouse-action.png";

const programs = [
  {
    name: "In-House Baseball",
    ages: "Ages 4-14",
    fee: inHouseFeeRange,
    feeIsFigure: true,
    text: "Our recreational league welcomes players of all skill levels. No tryouts required — just fun, skill-building, and making friends while learning the game.",
    to: "/in-house",
    image: inhouseAction,
    alt: "Youth player sliding into base",
    flood: true,
  },
  {
    name: "Rockets Travel",
    ages: "Ages 8-14",
    fee: travelFeesPendingLine,
    feeIsFigure: false,
    text: "Our travel program for experienced players looking to compete at the next level. Tryouts required. Pipeline to Burlington Central High School baseball.",
    to: "/travel",
    image: playerPitching,
    alt: "Youth player pitching",
    flood: false,
  },
];

const RegistrationSection = () => {
  return (
    <section id="registration" className="py-16 bg-muted/30">
      <div className="container">
        <div className="mb-8 md:mb-12">
          <h2 className="mb-3">Find Your Program</h2>
          <p className="text-muted-foreground">
            Whether you're new to baseball or ready for competitive play, CDBL has the right program for your child
          </p>
        </div>

        {/* Same structure in both cards: name, ages, fee, one link. Only In-House floods royal. */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          {programs.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col overflow-hidden rounded-card ${p.flood ? "royal-flood" : "bg-card border border-border"}`}
            >
              <img loading="lazy" decoding="async" src={p.image} alt={p.alt} className="h-48 md:h-56 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-none tracking-[-0.01em]">{p.name}</h3>
                <p className={`label-caps mt-2 ${p.flood ? "text-white/90" : "text-muted-foreground"}`}>{p.ages}</p>
                <p className={`mt-4 ${p.flood ? "text-white" : "text-muted-foreground"}`}>{p.text}</p>
                <div className="mt-auto pt-6">
                  <p className={`label-caps ${p.flood ? "text-white/90" : "text-muted-foreground"}`}>2027 fees</p>
                  <p className={p.feeIsFigure ? "label-caps !text-2xl mt-1" : "text-sm mt-1"}>{p.fee}</p>
                  <Link
                    to={p.to}
                    className={`mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 ${p.flood ? "text-white" : "text-primary"}`}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Button variant="outline" size="lg" asChild>
          <Link to="/schedule">See Upcoming Games →</Link>
        </Button>
      </div>
    </section>
  );
};

export default RegistrationSection;
