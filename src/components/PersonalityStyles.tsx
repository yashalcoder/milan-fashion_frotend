import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import bohemianImage from "@/assets/bohemian-style.jpg";
import careerImage from "@/assets/career-style.jpg";
import romanticImage from "@/assets/romantic-style.jpg";
import minimalImage from "@/assets/minimal-style.jpg";

const PersonalityStyles = () => {
  const personalities = [
    {
      name: "Bohemian",
      description: "Free-spirited and artistic",
      image: bohemianImage,
    },
    {
      name: "Career",
      description: "Professional and polished",
      image: careerImage,
    },
    {
      name: "Romantic",
      description: "Soft and feminine",
      image: romanticImage,
    },
    {
      name: "Minimal",
      description: "Clean and sophisticated",
      image: minimalImage,
    }
  ];

  return (
    <section className="luxury-section bg-muted/20">
      <div className="luxury-container">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-heading text-5xl md:text-6xl font-light mb-6 tracking-luxury">
            Shop by Personality
          </h2>
          <p className="text-muted-foreground text-lg leading-luxury font-light">
            Find your unique style vibe
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {personalities.map((personality, index) => (
            <Link 
              key={index} 
              to={`/inspiration?personality=${personality.name.toLowerCase()}`}
              className="group"
            >
              <Card className="luxury-card overflow-hidden border-border/30 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img 
                    src={personality.image} 
                    alt={personality.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                </div>
                <CardContent className="p-6 space-y-2">
                  <h3 className="font-heading text-2xl font-normal tracking-luxury">
                    {personality.name}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light">
                    {personality.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalityStyles;
