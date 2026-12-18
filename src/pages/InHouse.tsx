import { Button } from "@/components/ui/button";
import { IN_HOUSE_FEES_2027, IN_HOUSE_WEEKLY, feeLabel, feesNote, inHouseRegistrationRangeShort, inHouseSeasonLine, inHouseSeasonShort } from "@/config/season2027";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroInhouse from "@/assets/hero-inhouse.jpg";

const InHouse = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section 
          className="relative min-h-[320px] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[480px] py-16 md:py-24 text-primary-foreground overflow-hidden bg-cover bg-center sm:bg-center md:bg-[65%_center] flex items-center"
          style={{ 
            backgroundImage: `linear-gradient(to right, hsla(215, 100%, 26%, 0.9) 0%, hsla(201, 63%, 56%, 0.1) 100%), url('${heroInhouse}')`
          }}
        >
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                In-House Program
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl mb-1 leading-relaxed opacity-95">
                Where every child plays, learns, and loves the game. Recreational baseball for ages 4-14 using MLB team names.
              </p>
              <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 leading-relaxed opacity-80 italic">
                No tryouts. No cuts. Just baseball.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button 
                  variant="default" 
                  size="lg"
                  asChild
                  className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold"
                >
                  <Link to="/in-house/schedule">View Schedule</Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  asChild
                  className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-carolina hover:border-white font-semibold"
                >
                  <Link to="/in-house/teams">View Teams</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-page Navigation Grid */}
        <section className="py-10 bg-muted/50 border-b">
          <div className="container">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">Explore the Program</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { to: "/in-house/teams", label: "Teams & Divisions", desc: "See all divisions and meet your team" },
                { to: "/volunteer", label: "Volunteer", desc: "Help coach or support the league" },
                { to: "/in-house/schedule", label: "Schedule", desc: "View game dates and times" },
                { to: "/in-house/rules", label: "Rules & FAQ", desc: "Division rules and common questions" },
              ].map(({ to, label, desc }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex flex-col gap-2 p-4 rounded-lg border bg-card text-card-foreground shadow-sm hover:border-primary hover:shadow-md transition-all group"
                >
                  <span className="font-semibold text-sm leading-tight">{label}</span>
                  <span className="text-xs text-muted-foreground leading-snug">{desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* The facts */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why In-House?</h2>
            <ul className="space-y-3 text-lg list-disc pl-6 marker:text-primary">
              <li>No tryouts.</li>
              <li>Everyone plays.</li>
              <li>The fee includes a jersey and hat.</li>
              <li>Games are on CDBL fields.</li>
            </ul>
          </div>
        </section>

        {/* Season Overview */}
        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">What to Expect</h2>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>2027 season: {inHouseSeasonShort}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{inHouseSeasonLine}</p>
                  <div>
                    <p className="font-semibold mb-2">Typical week, by division</p>
                    <ul className="space-y-1 text-muted-foreground">
                      {IN_HOUSE_WEEKLY.map((w) => (
                        <li key={w.divisions}><strong>{w.divisions}:</strong> {w.load}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>What's Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground list-disc pl-5">
                    <li>Official CDBL jersey</li>
                    <li>Team hat</li>
                    <li>Volunteer coaches</li>
                    <li>End-of-season tournament</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2027 fees</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Mobile: card stack; Desktop: horizontal rows */}
                  <div className="grid grid-cols-1 gap-3 md:gap-0 md:space-y-2">
                    {IN_HOUSE_FEES_2027.map((division) => (
                      <div
                        key={division.name}
                        className="flex flex-col gap-1 rounded-lg border p-3 md:flex-row md:justify-between md:items-center md:rounded-none md:border-0 md:border-b md:last:border-0 md:p-0 md:pb-2"
                      >
                        <div>
                          <span className="font-semibold block md:inline">{division.name}</span>
                          <span className="text-sm text-muted-foreground md:ml-1">Ages {division.ages}</span>
                        </div>
                        <span className="font-bold text-primary text-lg md:text-base">{feeLabel(division.fee)}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">{feesNote}</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Button size="lg" variant="hero" asChild>
                <Link to="/in-house/schedule">View the Full Schedule</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Play Ball?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              2027 In-House registration runs {inHouseRegistrationRangeShort}.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                variant="default" 
                size="lg"
                asChild
                className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold"
              >
                <Link to="/registration">Registration info</Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                asChild
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-carolina hover:border-white font-semibold"
              >
                <Link to="/schedule">View Schedule</Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                asChild
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-carolina hover:border-white font-semibold"
              >
                <Link to="/new-to-cdbl">New to CDBL?</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InHouse;