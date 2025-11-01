import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Heart, Share2, Sparkles } from "lucide-react";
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
    // Check subscription status
    const hasSubscription = localStorage.getItem('hasSubscription');
    if (!hasSubscription) {
      navigate('/quiz-subscription');
      return;
    }

    const stateBodyShape = location.state?.bodyShape;
    const stateEmail = location.state?.email;
    const storedBodyShape = localStorage.getItem('userBodyShape');
    const storedEmail = localStorage.getItem('userEmail');
    
    setBodyShape(stateBodyShape || storedBodyShape || "");
    setUserEmail(stateEmail || storedEmail || "");
  }, [location, navigate]);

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
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-primary text-white">
            <Sparkles className="mr-2 h-4 w-4" />
            YOUR PERSONALIZED STYLE PROFILE
          </Badge>
          
          <h1 className="font-heading text-4xl md:text-6xl font-light mb-6 tracking-luxury">
            Shop by Body Shape
          </h1>
          
          <p className="text-muted-foreground text-lg leading-luxury font-light max-w-2xl mx-auto">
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
                <Badge className="absolute top-4 left-4 bg-secondary text-white">
                  {outfit.occasion}
                </Badge>
              </div>
              
              <CardHeader className="space-y-3">
                <CardTitle className="text-2xl  font-bold">{outfit.title}</CardTitle>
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
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-2xl font-bold text-primary">{outfit.price}</span>
                  <Button className="bg-primary shadow-luxury" onClick={()=>{addToCart(outfit)}}>
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto bg-muted/30 border-border/50">
          <CardContent className="p-12 text-center space-y-8">
            <div>
              <h3 className="font-heading text-3xl md:text-4xl font-light mb-4 tracking-luxury">Explore More Style Options</h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto leading-luxury font-light">
                Discover additional collections organized by personality and lifestyle
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="outline"
                className="  text-base border-2 font-light tracking-wide"
                onClick={() => navigate("/inspiration")}
              >
                Shop by Style
              </Button>
              <Button 
                size="lg" 
                className="bg-secondary text-white font-light tracking-wide uppercase hover:opacity-90"
                onClick={() => navigate("/live")}
              >
                Book Private Styling
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default QuizResults;
