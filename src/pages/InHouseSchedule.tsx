import { Button } from "@/components/ui/button";
import { SEASON_2027, fullDate, schedulePendingMessage } from "@/config/season2027";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const InHouseSchedule = () => {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">In-House League Schedule</h1>
            <p className="text-xl mb-8 max-w-2xl">View game schedules and important dates for all In-House divisions.</p>
            <Button 
              size="lg" 
              variant="hero"
              onClick={() => window.open('https://leagues.bluesombrero.com/Default.aspx?tabid=2121019', '_blank')}
              className="bg-background text-foreground hover:bg-background/90"
            >
              View Full Schedule on SportsConnect <ExternalLink className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        {/* Key Dates Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Important Dates - 2027 Season</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { date: fullDate(SEASON_2027.draftDay), title: "Draft Day", desc: "In-House teams are drafted" },
                { date: fullDate(SEASON_2027.practicesBegin), title: "Practices begin", desc: "In-House practices start" },
                { date: fullDate(SEASON_2027.openingDay), title: "Opening Day", desc: "Parade and first games" },
              ].map((item) => (
                <Card key={item.title}>
                  <CardHeader>
                    <Calendar className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-primary mb-2">{item.date}</p>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Game Schedule Info */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Game Schedules by Division</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              {schedulePendingMessage} Typical game times by division are shown below.
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>T-Ball & Pinto (Ages 4-8)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Game Times</p>
                        <p className="text-muted-foreground">Weekdays: 6:00 PM - 7:30 PM</p>
                        <p className="text-muted-foreground">Saturdays: 9:00 AM - 12:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Season Length</p>
                        <p className="text-muted-foreground">12-14 games (April - June)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Locations</p>
                        <p className="text-muted-foreground">Plato Center Fields</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mustang & Bronco (Ages 9-12)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Game Times</p>
                        <p className="text-muted-foreground">Weekdays: 6:00 PM - 8:00 PM</p>
                        <p className="text-muted-foreground">Saturdays: 9:00 AM - 3:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Season Length</p>
                        <p className="text-muted-foreground">16-18 games (April - July)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Locations</p>
                        <p className="text-muted-foreground">Plato Center Fields</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pony & Colt (Ages 13-14)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Game Times</p>
                        <p className="text-muted-foreground">Weekdays: 6:30 PM - 9:00 PM</p>
                        <p className="text-muted-foreground">Weekends: Variable</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Season Length</p>
                        <p className="text-muted-foreground">18-20 games (April - July)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-semibold">Locations</p>
                        <p className="text-muted-foreground">Stonebrook Fields</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">View Your Team Schedule</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Once the season begins, you can view your team's complete schedule, game results, and standings on SportsConnect.
            </p>
            <Button 
              variant="default" 
              size="lg"
              onClick={() => window.open('https://leagues.bluesombrero.com/Default.aspx?tabid=2121019', '_blank')}
              className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold"
            >
              Access SportsConnect <ExternalLink className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InHouseSchedule;