import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Heart, Share2 } from "lucide-react";
import outfit1 from "@/assets/outfit-1.jpg";
import outfit2 from "@/assets/outfit-2.jpg";
import outfit3 from "@/assets/outfit-3.jpg";
import outfit4 from "@/assets/outfit-4.jpg";
import { useState, useEffect } from "react";

const QuizResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [bodyShape, setBodyShape] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
 
  useEffect(() => {
    const stateBodyShape = location.state?.bodyShape;
    const stateEmail = location.state?.email;
    const storedBodyShape = localStorage.getItem('userBodyShape');
    const storedEmail = localStorage.getItem('userEmail');
    
    setBodyShape(stateBodyShape || storedBodyShape || "");
    setUserEmail(stateEmail || storedEmail || "");
  }, [location]);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const addToCart = (outfit: any) => {
    const newCart = [...cart, outfit];
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };
  const recommendedOutfits = [
    {
      id: 1,
      image: outfit1,
      title: "Professional Power Look",
      description: "Perfect for important meetings and presentations",
      occasion: "Office/Work",
      items: ["Navy Blazer", "Silk Blouse", "Tailored Trousers", "Leather Accessories"],
      price: "$485"
    },
    {
      id: 2,
      image: outfit2,
      title: "Casual Chic",
      description: "Effortlessly stylish for everyday wear",
      occasion: "Casual",
      items: ["Cashmere Sweater", "Designer Jeans", "White Sneakers", "Wool Beret"],
      price: "$340"
    },
    {
      id: 3,
      image: outfit3,
      title: "Evening Elegance",
      description: "Sophisticated look for special occasions",
      occasion: "Evening",
      items: ["Cocktail Dress", "Statement Heels", "Clutch Bag", "Jewelry"],
      price: "$620"
    },
    {
      id: 4,
      image: outfit4,
      title: "Weekend Comfort",
      description: "Relaxed yet put-together for weekends",
      occasion: "Casual",
      items: ["Bomber Jacket", "Basic Tee", "Comfortable Sneakers", "Cap"],
      price: "$280"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-block mb-6">
            <Badge className="text-xs tracking-widest uppercase bg-secondary text-secondary-foreground px-4 py-2">
              Curated for {bodyShape || "Your Shape"}
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Shop by Body Shape
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Exclusively curated outfits that complement your {bodyShape} silhouette by Milan's premier stylists.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {recommendedOutfits.map((outfit) => (
            <Card key={outfit.id} className="overflow-hidden hover:shadow-luxury transition-all duration-500 group border-border/50">
              <div className="aspect-[3/4] overflow-hidden relative bg-muted">
                <img 
                  src={outfit.image}
                  alt={outfit.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 right-6 flex gap-3">
                  <Button 
                    size="icon" 
                    className="rounded-full bg-white/95 hover:bg-white text-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="rounded-full bg-white/95 hover:bg-white text-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 delay-150"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <Badge className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm text-white border-0 px-3 py-1">
                  {outfit.occasion}
                </Badge>
              </div>
              
              <CardHeader className="space-y-3">
                <CardTitle className="text-2xl font-bold">{outfit.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">{outfit.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">Includes</div>
                  <div className="flex flex-wrap gap-2">
                    {outfit.items.map((item, index) => (
                      <Badge key={index} variant="outline" className="border-border/60 text-sm py-1">{item}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-border/50">
                  <span className="text-3xl font-bold tracking-tight">{outfit.price}</span>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 shadow-lg h-11" 
                    onClick={() => { addToCart(outfit) }}
                  >
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto bg-muted/30 border-border/50">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Elevate Your Wardrobe Further</h3>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Connect with our Milan-based stylists for live shopping sessions and bespoke styling consultations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-12 px-8 text-base"
                onClick={() => navigate("/live")}
              >
                Book Private Styling
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="h-12 px-8 text-base border-2"
                onClick={() => navigate("/wardrobe")}
              >
                View My Wardrobe
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default QuizResults;
