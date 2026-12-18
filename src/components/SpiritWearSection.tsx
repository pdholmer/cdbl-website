import { Button } from "@/components/ui/button";

const SpiritWearSection = () => {
  return (
    <section
      id="spirit-wear"
      className="py-16 relative overflow-hidden"
      style={{ background: 'var(--gradient-primary)' }}
    >
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center text-foreground">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            CDBL Spirit Wear
          </h2>

          <p className="text-lg md:text-xl mb-8 opacity-95">
            Show your Rockets pride with official CDBL merchandise.
          </p>

          <div className="mb-10 font-semibold">
            64+ products. <span className="opacity-90">10% of every order funds the league.</span>
          </div>

          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            onClick={() => window.open('https://strawberrycreekcreations.com/collections/cdbl_spiritwear', '_blank')}
          >
            Shop CDBL Spirit Wear
          </Button>

          <p className="text-xs md:text-sm opacity-75 mt-10">
            Official merchandise provided by Strawberry Creek Creations
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpiritWearSection;
