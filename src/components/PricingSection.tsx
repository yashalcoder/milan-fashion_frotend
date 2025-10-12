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
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Payment Plans</h2>
          <p className="text-muted-foreground">Choose a plan that fits your goals</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-primary shadow-luxury scale-105' : ''} transition-all hover:shadow-xl`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-primary mt-2">{plan.price}</div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-gradient-to-r from-primary to-secondary shadow-luxury' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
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
