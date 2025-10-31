import { Card, CardContent } from "@/components/ui/card";
import { Ruler, Palette, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const StyleJourney = () => {
  const steps = [
    {
      icon: Ruler,
      title: "Body Shape",
      description: "Discover your silhouette and get tailored tips.",
      link: "/quiz"
    },
    {
      icon: Palette,
      title: "Color Palette",
      description: "Scan or pick your best seasonal colors.",
      link: "/quiz"
    },
    {
      icon: ShoppingBag,
      title: "My Wardrobe",
      description: "Organize items and discover outfit combos.",
      link: "/profile"
    }
  ];

  return (
    <section className="luxury-section bg-background">
      <div className="luxury-container">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-heading text-5xl md:text-6xl font-light mb-6 tracking-luxury">
            Start Your Style Journey
          </h2>
          <p className="text-muted-foreground text-lg leading-luxury font-light">
            Three simple steps to transform your wardrobe
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Link 
              key={index} 
              to={step.link}
              className="group"
            >
              <Card className="luxury-card border-border/30 h-full transition-all duration-500 hover:border-accent/30 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardContent className="p-10 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto group-hover:bg-accent/20 transition-all duration-500 group-hover:scale-110">
                    <step.icon className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="font-heading text-2xl font-normal tracking-luxury">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-luxury font-light">
                    {step.description}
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

export default StyleJourney;
