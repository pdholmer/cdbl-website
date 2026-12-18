import { Button } from "@/components/ui/button";
import { SPORTSCONNECT_PORTAL_URL, travelGamesLine, travelPracticesLine, travelTryoutDatesLine, travelTryoutRegistrationOpensLine, travelWinterTrainingLine } from "@/config/season2027";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroTravelRockets from "@/assets/hero-travel-rockets.jpg";

const subPages = [
  { to: "/travel/registration", label: "Tryouts & Registration", desc: "Dates, eligibility & process" },
  { to: "/schedule", label: "Schedule", desc: "View games, practices & events" },
  { to: "/travel/faq", label: "Travel FAQ", desc: "Common questions answered" },
];

const Travel = () => {
  return <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[320px] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[480px] py-16 md:py-24 text-primary-foreground overflow-hidden bg-cover bg-center sm:bg-center md:bg-[65%_center] flex items-center" style={{
        backgroundImage: `linear-gradient(to right, hsla(215, 100%, 26%, 0.9) 0%, hsla(201, 63%, 56%, 0.1) 100%), url('${heroTravelRockets}')`
      }}>
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">CDBL Rockets</h1>
              <p className="text-base sm:text-lg md:text-xl mb-1 leading-relaxed opacity-95">Travel baseball building the pipeline to Burlington Central High School and beyond.</p>
              <p className="text-base sm:text-lg md:text-xl mb-3 leading-relaxed opacity-80 italic">Tryouts required. Ages 8–14.</p>
              <p className="text-base sm:text-lg mb-6 md:mb-8 font-semibold leading-relaxed">{travelTryoutDatesLine}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4">
                <Button variant="default" size="lg" asChild className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold">
                  <Link to="/travel/registration">Tryout info</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary font-semibold">
                  <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer">Register on SportsConnect</a>
                </Button>
                <p className="text-sm sm:text-base font-medium">{travelTryoutRegistrationOpensLine}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-page Navigation */}
        <section className="py-10 bg-muted/30 border-b border-border">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {subPages.map(({ to, label, desc }) => (
                <Link key={to} to={to} className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-sm transition-all group">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Building Future Rockets */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Building Future Rockets</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our travel program creates a direct pipeline to Burlington Central High School (District 301).
              </p>
            </div>
          </div>
        </section>

        {/* What to expect */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">What Makes Rockets Competitive</h2>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              <div>
                <h3 className="text-xl font-bold mb-2">Season</h3>
                <p className="text-muted-foreground">
                  {travelWinterTrainingLine} {travelGamesLine} {travelPracticesLine}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">Coaching Staff</h3>
                <p className="text-muted-foreground">
                  Experienced coaches with high school and college playing backgrounds. Focus on advanced skill development and game strategy.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">High School Pipeline</h3>
                <p className="text-muted-foreground">
                  Direct pathway to Burlington Central High School varsity program. Many Rockets alumni are current team leaders.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">Player Development</h3>
                <p className="text-muted-foreground">
                  Advanced training in hitting mechanics, pitching development, defensive positioning, and mental game preparation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to try out?</h2>
            <p className="text-lg font-semibold mb-8 max-w-2xl mx-auto">{travelTryoutDatesLine}</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Button variant="default" size="lg" asChild className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold">
                <Link to="/travel/registration">Tryout info</Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary font-semibold">
                <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer">Register on SportsConnect</a>
              </Button>
            </div>
            <p className="mt-4 text-sm sm:text-base font-medium">{travelTryoutRegistrationOpensLine}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default Travel;
