import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IN_HOUSE_WEEKLY, SEASON_2027, fullDate, inHouseChampionshipLabel, inHouseRegistrationRangeShort, inHouseTournamentDates } from "@/config/season2027";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DivisionFinder from "@/components/DivisionFinder";
import aerialSmall from "@/assets/daylight-newto-aerial-1200.webp.asset.json";
import aerialLarge from "@/assets/daylight-newto-aerial-2400.webp.asset.json";
import cdblLogo from "@/assets/cdbl-logo-main.png";

const NewToCDBL = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <img data-print-hide src={aerialLarge.url} srcSet={`${aerialSmall.url} 1200w, ${aerialLarge.url} 2400w`} sizes="100vw" width={2400} height={1798} alt="Aerial view of a baseball diamond in sunlight" fetchPriority="high" className="daylight-page-photo" />
        {/* Hero Section */}
        <section className="daylight-page-top py-16 bg-background text-foreground">
          <div className="container">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">New to CDBL?</h1>
            <p className="text-xl max-w-2xl mb-8">Everything you need to know to get started with your child's baseball journey.</p>
            <Button
              variant="outline"
              className="border border-primary bg-background text-primary hover:bg-muted font-semibold"
              onClick={() => window.print()}
            >
              <Printer className="mr-2 h-4 w-4" />
              Print Getting Started Checklist
            </Button>
          </div>
        </section>

        {/* Hidden print-only checklist */}
        <div id="print-checklist" className="hidden print:block p-8 font-sans text-black max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6 border-b-2 border-black pb-4">
            <img src={cdblLogo} alt="CDBL Logo" className="h-16 w-auto" />
            <div>
              <h1 className="text-2xl font-bold">2027 Getting Started Checklist</h1>
              <p className="text-sm">Central District Baseball League · cdbaseball.org</p>
            </div>
          </div>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Key Dates</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li>☐ <strong>{fullDate(SEASON_2027.inHouseRegistrationOpens)}:</strong> Registration opens</li>
            <li>☐ <strong>{fullDate(SEASON_2027.inHouseRegistrationCloses)}:</strong> Registration closes</li>
            <li>☐ <strong>{fullDate(SEASON_2027.draftDay)}:</strong> Draft Day</li>
            <li>☐ <strong>{fullDate(SEASON_2027.practicesBegin)}:</strong> Practices begin</li>
            <li>☐ <strong>{fullDate(SEASON_2027.openingDay)}:</strong> Opening Day</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Equipment Checklist</h2>
          <p className="text-sm mb-1"><strong>CDBL Provides:</strong> Jersey, hat, team equipment</p>
          <p className="text-sm mb-1"><strong>You Provide:</strong></p>
          <ul className="mb-4 space-y-1 text-sm ml-4">
            <li>☐ Baseball glove (appropriate for age)</li>
            <li>☐ Batting helmet (face guard optional)</li>
            <li>☐ Baseball pants</li>
            <li>☐ Cleats (no metal under age 13)</li>
            <li>☐ Athletic cup (recommended for all players)</li>
            <li>☐ Water bottle</li>
            <li>☐ Bat (optional — team bats available)</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Volunteer Duties</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li>☐ 2 concession stand shifts per season</li>
            <li>☐ Help at 1 league event (Opening Day, field cleanup, or fundraiser)</li>
            <li>☐ Optional: Coaching, team parent, scorekeeper roles</li>
          </ul>

          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">Key Contacts</h2>
          <ul className="mb-4 space-y-1 text-sm">
            <li><strong>League Communications:</strong> Communications@cdbaseball.org</li>
            <li><strong>Website:</strong> cdbaseball.org</li>
          </ul>

          <p className="text-xs text-gray-500 mt-8 border-t pt-2">
            Central District Baseball League — 2027 Season · cdbaseball.org
          </p>
        </div>

        {/* Division Finder Tool */}
        <section className="py-12 bg-background">
          <div className="container max-w-2xl">
            <DivisionFinder />
          </div>
        </section>

        {/* Getting Started Timeline */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Getting Started Timeline</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">1</div>
                <div className="flex-1 pb-8 border-l-2 border-border pl-6 ml-6">
                  <h3 className="text-xl font-bold mb-2">Register Your Child</h3>
                  <p className="text-muted-foreground mb-3">
                    Complete online registration through SportsConnect between {inHouseRegistrationRangeShort.replace(" to ", " and ")}.
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/registration">Registration Info</Link>
                  </Button>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">2</div>
                <div className="flex-1 pb-8 border-l-2 border-border pl-6 ml-6">
                  <h3 className="text-xl font-bold mb-2">Draft Day & Team Assignment</h3>
                  <p className="text-muted-foreground">
                    <strong>{fullDate(SEASON_2027.draftDay)}:</strong> Coaches draft teams. You'll be notified of your child's team and coach by email.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">3</div>
                <div className="flex-1 pb-8 border-l-2 border-border pl-6 ml-6">
                  <h3 className="text-xl font-bold mb-2">First Team Practice</h3>
                  <p className="text-muted-foreground">
                    <strong>{fullDate(SEASON_2027.practicesBegin)}:</strong> Practices begin. Your coach will contact you with practice schedule and team details. Meet your teammates and get ready for the season!
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">4</div>
                <div className="flex-1 pl-6 ml-6">
                  <h3 className="text-xl font-bold mb-2">Opening Day & Season</h3>
                  <p className="text-muted-foreground">
                    <strong>{fullDate(SEASON_2027.openingDay)}:</strong> Opening Day parade and first games. The season ends with the In-House Tournament {inHouseTournamentDates} and {inHouseChampionshipLabel}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What to Expect</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="font-heading text-2xl md:text-3xl">Equipment Needs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>CDBL Provides:</strong> Jersey, hat, team equipment
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>You Provide:</strong>
                  </p>
                  <ul className="text-sm text-muted-foreground grid sm:grid-cols-2 gap-x-6 gap-y-1 ml-4">
                    <li>• Baseball glove (appropriate for age)</li>
                    <li>• Batting helmet (face guard optional)</li>
                    <li>• Baseball pants</li>
                    <li>• Cleats (no metal under age 13)</li>
                    <li>• Athletic cup (recommended for all players)</li>
                    <li>• Water bottle</li>
                    <li>• Bat (optional, can use team bats)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Practice & Game Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Typical weekly schedule varies by division:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    {IN_HOUSE_WEEKLY.map((w) => (
                      <li key={w.divisions}><strong>{w.divisions}:</strong> {w.load}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">
                    Games typically 6:00pm weeknights or Saturday mornings/afternoons.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Parent Volunteer Duties</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    All families are asked to help out:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• 2 concession stand shifts per season</li>
                    <li>• Help at 1 league event (Opening Day, field cleanup, fundraiser)</li>
                    <li>• Optional: Coaching, team parent, scorekeeper</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">
                    Sign-ups coordinated by your team coach.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Playing Time Policy</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    CDBL is committed to fair play:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Every player plays at least 3 innings per game</li>
                    <li>• Positions rotated throughout season</li>
                    <li>• No player sits out consecutive innings</li>
                    <li>• Emphasis on development over winning</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Picture Day & Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Special events throughout the season:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Team & individual photos (Spring)</li>
                    <li>• Opening Day ceremonies</li>
                    <li>• All-Star games</li>
                    <li>• End-of-season celebration</li>
                    <li>• Spirit Wear sales throughout season</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Sportsmanship & Conduct</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    We emphasize respect and integrity:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Zero tolerance for unsportsmanlike conduct</li>
                    <li>• Respect for umpires, coaches, opponents</li>
                    <li>• Positive encouragement only</li>
                    <li>• Code of Conduct for players & parents</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Communication */}
        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Staying Connected</h2>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Team Communication</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Your coach will be your primary contact for team-specific information. They'll communicate practice schedules, game times, rainouts, and team events via email and/or team app.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>League Updates</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Important league-wide announcements (weather cancellations, events, policy updates) will be sent via email to the address you used during registration. Check your spam folder and add Communications@cdbaseball.org to your contacts.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Questions or Concerns?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    We're here to help! Contact us anytime with questions about registration, rules, or league operations.
                  </p>
                  <Button asChild>
                    <Link to="/contact">Contact CDBL</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Register your child today and join the CDBL family for an unforgettable baseball season!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                variant="default" 
                size="lg"
                asChild
                className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold"
              >
                <Link to="/registration">Registration Info</Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                asChild
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-carolina hover:border-white font-semibold"
              >
                <Link to="/in-house">View Programs</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewToCDBL;
