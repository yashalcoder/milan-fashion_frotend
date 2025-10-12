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
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Style Journey</h2>
          <p className="text-muted-foreground">Three simple steps to transform your wardrobe</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <Link key={index} to={step.link}>
              <Card className="group hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 hover:border-primary/20">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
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
