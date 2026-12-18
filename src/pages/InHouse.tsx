import { Button } from "@/components/ui/button";
import { IN_HOUSE_FEES_2027, IN_HOUSE_WEEKLY, feeLabel, feesNote, inHouseRegistrationRangeShort, inHouseSeasonLine, inHouseSeasonShort } from "@/config/season2027";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeamStitch from "@/components/graphics/SeamStitch";
import TicketStub from "@/components/TicketStub";

const InHouse = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="daylight-page-top py-16 bg-background text-foreground">
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <h1>In-House Program</h1>
              <SeamStitch className="mt-5 block w-56" />
              <p className="mt-6 mb-8">
                Where every child plays, learns, and loves the game. Recreational baseball for ages 4-14 using MLB team names.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button 
                  variant="default" 
                  size="lg"
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  <Link to="/in-house/schedule">View Schedule</Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  asChild
                  className="border border-primary bg-background text-primary hover:bg-muted font-semibold"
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
            <p className="label-caps text-muted-foreground mb-5">Explore the Program</p>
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

              <div>
                <h3 className="mb-4">2027 fees</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {IN_HOUSE_FEES_2027.map((division) => (
                    <TicketStub key={division.name} name={division.name} ages={division.ages} fee={feeLabel(division.fee)} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">{feesNote}</p>
              </div>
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