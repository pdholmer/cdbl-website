import { inHouseRegistrationRangeShort, inHouseFeeFor, inHouseSeasonLine, inHouseWeeklyFor, teamsPendingMessage } from "@/config/season2027";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const divisions = [
  { name: "T-Ball", ages: "4-6", format: "Tee Ball", description: "Introduction to baseball fundamentals with emphasis on fun and learning. Players hit off a tee, learn basic throwing and fielding skills." },
  { name: "Pinto", ages: "7-8", format: "Coach Pitch", description: "Coach pitch baseball developing hitting and fielding skills. Games typically weeknights (6pm) and Saturdays." },
  { name: "Mustang", ages: "9-10", format: "Player Pitch", description: "Player pitch baseball with focus on game strategy, teamwork, and advanced fundamentals. Pitch counts enforced for player safety." },
  { name: "Bronco", ages: "11-12", format: "Player Pitch", description: "Player pitch baseball building on Mustang, with focus on game strategy, teamwork, and advanced fundamentals. Pitch counts enforced for player safety." },
  { name: "Pony", ages: "13-14", format: "Player Pitch", description: "Advanced skills with increased competitive play. Strict pitch counts and proper mechanics emphasized." },
];

const InHouseTeams = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section 
          className="relative py-16 md:py-24 text-primary-foreground overflow-hidden"
          style={{ background: 'var(--gradient-hero)' }}
        >
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">In-House Teams & Divisions</h1>
            <p className="text-xl max-w-2xl">Recreational baseball organized by age. T-Ball plays in CDBL-branded jerseys with minor league team hats; Pinto and above wear MLB team names.</p>
          </div>
        </section>

        {/* Registration Reminder */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="mb-12 p-6 bg-muted/40 rounded-card max-w-4xl mx-auto">
              <h3 className="text-xl font-bold mb-2 text-center">{teamsPendingMessage}</h3>
              <p className="text-center text-muted-foreground">
                2027 In-House registration runs {inHouseRegistrationRangeShort}.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4">In-House League Divisions</h2>
              <p className="text-muted-foreground max-w-3xl mb-4">
                Our In-House program features recreational teams organized by age division. Teams are formed based on age, skill level, and availability to ensure balanced, competitive play.
              </p>
              <Button variant="outline" asChild size="sm">
                <Link to="/new-to-cdbl">New to CDBL? Start Here →</Link>
              </Button>
            </div>

            <p className="mb-8 font-semibold">
              2027 season: {inHouseSeasonLine}
            </p>

            {/* Same structure in every card: name, ages, fee, weekly load, one link. All neutral. */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {divisions.map((division) => (
                <article key={division.name} className="flex flex-col rounded-card border border-border bg-card p-6">
                  <h3 className="font-display font-extrabold text-3xl leading-none tracking-[-0.01em]">{division.name} Division</h3>
                  <p className="label-caps mt-2 text-muted-foreground">Ages {division.ages} • {division.format}</p>
                  <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 items-baseline">
                    <dt className="label-caps text-muted-foreground">2027 fee</dt>
                    <dd className="label-caps !text-lg">{inHouseFeeFor(division.name)}</dd>
                    <dt className="label-caps text-muted-foreground">Time commitment</dt>
                    <dd className="text-sm">{inHouseWeeklyFor(division.name)} per week</dd>
                  </dl>
                  <p className="text-sm text-muted-foreground mt-4 mb-4">{division.description}</p>
                  <Link to="/in-house/rules" className="mt-auto inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                    View Rules & Policies →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Team Names Section */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-center">How Team Names & Uniforms Work</h2>
            <p className="text-muted-foreground text-center mb-4">
              Players and coaches don't pick their team — assignments are made each season to keep divisions balanced.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-8 text-left">
              <div className="p-6 rounded-lg bg-background border border-border">
                <h3 className="font-bold text-lg mb-2">T-Ball</h3>
                <p className="text-sm text-muted-foreground">
                  CDBL-branded jerseys paired with minor league team hats that match each team's color-way.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-background border border-border">
                <h3 className="font-bold text-lg mb-2">Pinto & Above</h3>
                <p className="text-sm text-muted-foreground">
                  Teams are named after Major League Baseball clubs — Cardinals, Cubs, Dodgers, Yankees, Red Sox, and more — with matching jerseys and hats.
                </p>
              </div>
            </div>
            <div className="text-center">
              <Button size="lg" variant="hero" asChild>
                <Link to="/in-house">Learn About In-House</Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default InHouseTeams;