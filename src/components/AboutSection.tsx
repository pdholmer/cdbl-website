import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import cdblSeal from "@/assets/cdbl-seal.png";

const AboutSection = () => {
  return (
    <section id="about" className="py-10 md:py-14 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-[minmax(0,1fr)_auto] gap-8 md:gap-16 items-center">
          <div>
            <h2 className="mb-4">Welcome to CDBL</h2>
            <p className="text-muted-foreground mb-4">
              The Central District Baseball League has served Burlington & Plato Center, IL since 1987 — a 501(c)(3) non-profit committed to skill development, teamwork, and the pure joy of baseball.
            </p>
            <p className="text-muted-foreground mb-6">
              Whether your child is just starting out or ready to compete at the travel level, CDBL has a program built for every player.
            </p>
            <Button asChild variant="default" size="lg">
              <Link to="/about">Learn More About CDBL →</Link>
            </Button>
          </div>
          <img loading="lazy" decoding="async"
            src={cdblSeal}
            alt="CDBL Seal - Excellence in Youth Baseball"
            className="hidden md:block w-full max-w-[220px] h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
