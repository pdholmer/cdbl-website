import { Button } from "@/components/ui/button";
import youthUmpire from "@/assets/youth-umpire.png";
import { FileText, ExternalLink } from "lucide-react";
const UmpiresSection = () => {
  return <section id="umpires" className="py-12 md:py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            Youth Umpire Program
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the Junior Blues and become part of the game
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-[var(--shadow-card)] border border-primary/20 overflow-hidden mb-8 md:mb-12">
          <div className="flex flex-col lg:flex-row">
            <div className="order-1 lg:order-2 lg:w-2/5">
              <img src={youthUmpire} alt="Youth umpire making a call during a Rockets baseball game" className="w-full object-cover h-64 md:h-80 lg:h-full" />
            </div>
            <div className="order-2 lg:order-1 lg:flex-1 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Calling All Future Umpires!</h3>
              <p className="text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
                The Fox Valley Blues Umpires Association's Junior Blues (JVB) youth umpire program is recruiting dedicated boys and girls ages 13–18 who love baseball and softball.
              </p>
              <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8">
                Junior Blues umpires are paid per game, get training, stay part of the game, and build leadership and teamwork skills.
              </p>

              <div className="flex flex-col gap-3">
                <Button variant="hero" size="lg" className="w-full" onClick={() => window.open('https://forms.gle/JYC4DrjqxtTqSRF1A', '_blank')}>
                  Sign Up Now
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="lg" className="w-full" onClick={() => window.open('https://cdn3.sportngin.com/attachments/document/4dfb-2881317/JVB_Flyer_-_Generic_2026.pdf?_gl=1*1dmueco*_ga*MjkwNjQ3ODgxLjE3NzE5ODUwMTE.#_ga=2.33686177.1627488704.1771985011-290647881.1771985011', '_blank')}>
                    <FileText className="w-4 h-4 mr-1" />
                    Download Flyer
                  </Button>
                  <Button variant="outline" size="lg" className="w-full" onClick={() => window.open('https://www.fvbumpire.com/jvblues/', '_blank')}>
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Visit FVB Website
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>;
};
export default UmpiresSection;