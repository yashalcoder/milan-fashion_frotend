import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, ScanLine, Sparkles, ShoppingCart } from "lucide-react";
import mobileAppImage from "@/assets/mobile-app.jpg";

const MobileApp = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Complete Style Profile",
      description: "Access body shape, color palette, and wardrobe"
    },
    {
      icon: ScanLine,
      title: "AI-Powered Scanning",
      description: "Analyze new items with instant recommendations"
    },
    {
      icon: Sparkles,
      title: "Instant Outfit Ideas",
      description: "Generate combinations for any occasion"
    },
    {
      icon: ShoppingCart,
      title: "Shopping Integration",
      description: "Shop recommended items seamlessly"
    }
  ];

  return (
    <section className="luxury-section bg-muted/20">
      <div className="luxury-container">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-heading text-5xl md:text-6xl font-light mb-6 tracking-luxury">
            Style On The Go
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-luxury font-light">
            Download our mobile app to access your style profile, outfit recommendations, and connect with your personal Milan stylist anytime, anywhere.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto items-center">
          <div className="order-2 lg:order-1 space-y-10">
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className="luxury-card border-border/30 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8 space-y-4">
                    <feature.icon className="h-12 w-12 text-accent" />
                    <h3 className="font-heading text-xl font-normal tracking-luxury">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-luxury font-light">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="xl" variant="luxury" className="flex-1">
                Download for iOS
              </Button>
              <Button size="xl" variant="outline" className="flex-1">
                Download for Android
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full animate-luxury-pulse" />
              <img 
                src={mobileAppImage}
                alt="Mobile App showcasing style profile and outfit recommendations"
                className="relative rounded-2xl shadow-2xl transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
