import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { inHouseWeeklySummary } from "@/config/season2027";
import playerPitching from "@/assets/rockets-pitcher.png";
import inhouseAction from "@/assets/inhouse-action.png";

const RegistrationSection = () => {
  return (
    <section id="registration" className="py-12 md:py-20 relative overflow-hidden"
             style={{ background: 'var(--gradient-subtle)' }}>
      <div className="container">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            Find Your Program
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're new to baseball or ready for competitive play, CDBL has the right program for your child
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* In-House Program Card - Primary focus */}
          <Card className="overflow-hidden border-2 border-primary shadow-lg hover:shadow-xl transition-all">
            <div className="relative h-48 md:h-56">
              <img 
                src={inhouseAction} 
                alt="Youth player sliding into base" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">In-House Baseball</h3>
              </div>
            </div>
            <CardContent className="p-5 md:p-6">
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our recreational league welcomes players of all skill levels. No tryouts required — just fun, skill-building, and making friends while learning the game.
              </p>
              
              <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-6 gap-y-2 mb-5 text-sm list-disc pl-5 marker:text-primary">
                <li>All skill levels welcome</li>
                <li>{inHouseWeeklySummary.charAt(0).toUpperCase() + inHouseWeeklySummary.slice(1)}</li>
                <li>Local games only</li>
                <li>Ages 4-14</li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 [&>*]:min-h-[48px]">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1"
                  asChild
                >
                  <Link to="/in-house">
                    Learn More
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Travel Program Card - Secondary */}
          <Card className="overflow-hidden border-2 border-border hover:border-carolina transition-all">
            <div className="relative h-48 md:h-56">
              <img 
                src={playerPitching} 
                alt="Youth player pitching" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">Rockets Travel</h3>
              </div>
            </div>
            <CardContent className="p-5 md:p-6">
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our travel program for experienced players looking to compete at the next level. 
                Tryouts required. Pipeline to Burlington Central High School baseball.
              </p>
              
              <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-6 gap-y-2 mb-5 text-sm list-disc pl-5 marker:text-primary">
                <li>Tryouts required</li>
                <li>5-8 weekend tournaments</li>
                <li>Regional and state travel</li>
                <li>Ages 8-14</li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 [&>*]:min-h-[48px]">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1"
                  asChild
                >
                  <Link to="/travel#tryouts">
                    View Tryout Info
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="flex-1"
                  asChild
                >
                  <Link to="/travel">
                    Learn More
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cross-link to schedule */}
        <div className="text-center mb-8 md:mb-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/schedule">
              See Upcoming Games →
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;
