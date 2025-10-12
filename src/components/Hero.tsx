import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center pt-20">
        <Badge variant="outline" className="mb-6 border-white/20 bg-white/10 text-white backdrop-blur-sm">
          <span className="mr-2">✨</span>
          EXCLUSIVE MILAN EXPERIENCE
        </Badge>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Get Styled <br />
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Live from Milan!
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
          Experience personalized high-fashion styling directly from the heart of Milan's luxury district. 
          Your dedicated stylist brings runway trends to your wardrobe.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-white shadow-luxury hover:shadow-xl transition-all">
            Book Your Session
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 backdrop-blur-sm">
            <Phone className="mr-2 h-5 w-5" />
            Contact Stylist
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto text-white">
          <div>
            <div className="text-4xl font-bold mb-2">500+</div>
            <div className="text-white/70 text-sm">Styled Clients</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">15+</div>
            <div className="text-white/70 text-sm">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-white/70 text-sm">VIP Service</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
