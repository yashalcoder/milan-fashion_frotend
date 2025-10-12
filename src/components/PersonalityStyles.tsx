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
      gradient: "from-amber-500 to-orange-500"
    },
    {
      name: "Career",
      description: "Professional and polished",
      image: careerImage,
      gradient: "from-slate-700 to-slate-900"
    },
    {
      name: "Romantic",
      description: "Soft and feminine",
      image: romanticImage,
      gradient: "from-pink-400 to-rose-500"
    },
    {
      name: "Minimal",
      description: "Clean and sophisticated",
      image: minimalImage,
      gradient: "from-neutral-300 to-stone-400"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Personality</h2>
          <p className="text-muted-foreground">Find your unique style vibe</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {personalities.map((personality, index) => (
            <Link 
              key={index} 
              to={`/inspiration?personality=${personality.name.toLowerCase()}`}
            >
              <Card className="group overflow-hidden hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img 
                    src={personality.image} 
                    alt={personality.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${personality.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{personality.name}</h3>
                  <p className="text-muted-foreground text-sm">{personality.description}</p>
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
