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
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Style On The Go</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Download our mobile app to access your style profile, outfit recommendations, and connect with your personal Milan stylist anytime, anywhere.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <div className="order-2 md:order-1">
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-card transition-shadow">
                  <CardContent className="p-6">
                    <feature.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <Button size="lg" className="flex-1 bg-secondary shadow-luxury">
                Download for iOS
              </Button>
              <Button size="lg" variant="outline" className="flex-1 hover:text-white hover:bg-primary">
                Download for Android
              </Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl rounded-full" />
              <img 
                src={mobileAppImage}
                alt="Mobile App"
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
