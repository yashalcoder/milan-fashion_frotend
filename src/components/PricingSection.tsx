import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Style Starter",
      price: "$29",
      description: "Personalized mini style guide based on your quiz.",
      features: [
        "Body shape tips",
        "3 outfit ideas",
        "Email delivery"
      ],
      popular: false
    },
    {
      name: "Live Milan Session",
      price: "$89",
      description: "30-min session with stylist live from Milan boutiques.",
      features: [
        "Video consult",
        "Shop links during call",
        "Post-call recap"
      ],
      popular: true
    },
    {
      name: "Complete Styling",
      price: "$199",
      description: "Head-to-toe styling + capsule wardrobe plan.",
      features: [
        "Wardrobe review",
        "10 outfit recipes",
        "Priority support"
      ],
      popular: false
    }
  ];

  return (
    <section className="luxury-section bg-background">
      <div className="luxury-container">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-heading text-5xl md:text-6xl font-light mb-6 tracking-luxury">
            Payment Plans
          </h2>
          <p className="text-muted-foreground text-lg leading-luxury font-light">
            Choose a plan that fits your goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative border-border/30 transition-all duration-500 hover:shadow-xl animate-fade-in ${
                plan.popular ? 'border-accent shadow-luxury scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {plan.popular && (
                <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-background uppercase tracking-wide-luxury">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="space-y-6 p-8">
                <CardTitle className="font-heading text-3xl font-normal tracking-luxury">
                  {plan.name}
                </CardTitle>
                <div className="font-heading text-5xl font-light text-accent">{plan.price}</div>
                <CardDescription className="text-base leading-luxury font-light">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button 
                  className={`w-full ${plan.popular ? 'bg-accent hover:bg-accent/90' : ''}`}
                  variant={plan.popular ? 'luxury' : 'outline'}
                  size="lg"
                >
                  Select {plan.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
