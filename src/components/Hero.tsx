import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero_bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="luxury-container relative z-10 text-center py-32 md:py-42">
        <Badge 
          variant="outline" 
          className="mb-8 border-accent/30 bg-accent/10 text-accent backdrop-blur-sm uppercase tracking-wide-luxury animate-fade-in-down"
        >
          Exclusive Milan Experience
        </Badge>

        <h1 className="font-heading text-6xl md:text-8xl font-light text-white mb-8 leading-luxury-tight tracking-luxury animate-fade-in-up">
          Get Styled
          <br />
          <span className="text-accent font-normal italic">
            Live from Milan!
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-12 leading-luxury font-light animate-fade-in">
          Experience personalized high-fashion styling directly from the heart of Milan's luxury district. 
          Your dedicated stylist brings runway trends to your wardrobe.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20 animate-fade-in">
          <Button size="xl" variant="luxury">
            Book Your Session
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="xl" variant="outlineLight" className="border-white text-white hover:bg-white hover:text-primary">
            <Phone className="mr-2 h-5 w-5" />
            Contact Stylist
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-12 max-w-4xl mx-auto text-white animate-fade-in-up">
          <div className="space-y-3">
            <div className="font-heading text-5xl md:text-6xl font-light text-accent">500+</div>
            <div className="text-white/70 text-sm uppercase tracking-wide-luxury font-light">Styled Clients</div>
          </div>
          <div className="space-y-3">
            <div className="font-heading text-5xl md:text-6xl font-light text-accent">15+</div>
            <div className="text-white/70 text-sm uppercase tracking-wide-luxury font-light">Years Experience</div>
          </div>
          <div className="space-y-3">
            <div className="font-heading text-5xl md:text-6xl font-light text-accent">100%</div>
            <div className="text-white/70 text-sm uppercase tracking-wide-luxury font-light">VIP Service</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
