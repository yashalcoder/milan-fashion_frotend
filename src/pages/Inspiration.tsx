import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import bohemianImage from "@/assets/bohemian-style.jpg";
import careerImage from "@/assets/career-style.jpg";
import romanticImage from "@/assets/romantic-style.jpg";
import minimalImage from "@/assets/minimal-style.jpg";
import { Heart, ShoppingBag } from "lucide-react";

const Inspiration = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const personality = searchParams.get("personality") || "all";

  useEffect(() => {
    // Check subscription status
    const hasSubscription = localStorage.getItem('hasSubscription');
    if (!hasSubscription) {
      navigate('/quiz');
    }
  }, [navigate]);

  const inspirationItems = [
    {
      personality: "bohemian",
      image: bohemianImage,
      title: "Flowing Maxi Dress",
      price: "$89",
      brand: "Free People"
    },
    {
      personality: "career",
      image: careerImage,
      title: "Tailored Blazer",
      price: "$245",
      brand: "Theory"
    },
    {
      personality: "romantic",
      image: romanticImage,
      title: "Lace Detail Blouse",
      price: "$125",
      brand: "Zimmermann"
    },
    {
      personality: "minimal",
      image: minimalImage,
      title: "Classic Trench Coat",
      price: "$320",
      brand: "COS"
    }
  ];

  const filteredItems = personality === "all" 
    ? inspirationItems 
    : inspirationItems.filter(item => item.personality === personality);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl md:text-6xl font-light mb-6 tracking-luxury">
            Shop by Style
          </h1>
          <p className="text-muted-foreground text-lg leading-luxury font-light max-w-2xl mx-auto">
            Explore curated collections organized by personality. A complement to your body shape recommendations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-luxury transition-all duration-300">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Button 
                  size="icon" 
                  variant="secondary"
                  className="absolute top-4 right-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">{item.brand}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{item.price}</span>
                  <Button size="sm" variant="ghost">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Shop
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Inspiration;
