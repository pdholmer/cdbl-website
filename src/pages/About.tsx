import cdblSeal from "@/assets/cdbl-seal.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEASON_NUMBER_2027 } from "@/config/season2027";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const About = () => {
  return <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 text-primary-foreground overflow-hidden bg-primary">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About CDBL</h1>
            <p className="text-xl max-w-2xl">Building character, skills, and community through youth baseball since 1987.</p>
          </div>
        </section>

        {/* Welcome note (moved here from Home, unchanged). */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 className="mb-6">Welcome to CDBL</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              The Central District Baseball League has served Burlington & Plato Center, IL since 1987 — a 501(c)(3) non-profit committed to skill development, teamwork, and the pure joy of baseball.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether your child is just starting out or ready to compete at the travel level, CDBL has a program built for every player.
            </p>
          </div>
        </section>

        {/* Mission & History */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  The Central District Baseball League has proudly served Burlington & Plato Center, IL and the surrounding community since 1987. As a non-profit organization, we're committed to providing exceptional youth baseball programs that emphasize skill development, teamwork, sportsmanship, and the pure joy of the game.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our mission is simple: foster a love of baseball while creating lasting memories and friendships. Whether your child is just starting out or looking to take their game to the next level with our Travel teams, CDBL offers programs designed to help every player succeed both on and off the field.
                </p>
              </div>
              <div className="flex justify-center">
                <img loading="lazy" decoding="async" src={cdblSeal} alt="CDBL Seal" className="w-full max-w-md h-auto drop-shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-16 bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our History</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-2xl font-bold text-primary">1987</div>
                <div className="flex-1 pl-6">
                  <h3 className="text-xl font-bold mb-2">CDBL Founded</h3>
                  <p className="text-muted-foreground">
                    The Central District Baseball League was established by a group of dedicated parents and coaches who wanted to provide quality youth baseball to Burlington and surrounding communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The one number */}
        <section className="py-16 bg-muted/30">
          <div className="container text-center">
            <div className="text-5xl md:text-6xl font-bold text-primary mb-2">{SEASON_NUMBER_2027}</div>
            <p className="text-muted-foreground font-semibold">season in 2027</p>
          </div>
        </section>

        {/* Board Members */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Board of Directors</h2>
            <p className="text-center text-muted-foreground mb-12">
              <Link to="/board" className="text-primary hover:underline font-semibold">View meeting schedules, minutes, and election information →</Link>
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>Jason Taylor</CardTitle>
                  <p className="text-sm text-primary font-semibold">President</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Leading CDBL's mission to provide exceptional youth baseball programs and foster community engagement.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Carrie Wolak</CardTitle>
                  <p className="text-sm text-primary font-semibold">Vice President</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Overseeing operations, registration, scheduling, and website management for the league.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Todd Weachter</CardTitle>
                  <p className="text-sm text-primary font-semibold">Treasurer</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Managing league finances and overseeing division operations.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Danae Wezdecki</CardTitle>
                  <p className="text-sm text-primary font-semibold">Secretary</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Maintaining league records and supporting travel program coordination.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default About;