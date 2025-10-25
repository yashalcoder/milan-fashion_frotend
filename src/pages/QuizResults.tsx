import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ShoppingBag, Heart, Share2 } from "lucide-react";
import outfit1 from "@/assets/outfit-1.jpg";
import outfit2 from "@/assets/outfit-2.jpg";
import outfit3 from "@/assets/outfit-3.jpg";
import outfit4 from "@/assets/outfit-4.jpg";
import { useState } from "react";

const QuizResults = () => {
  const navigate = useNavigate();
 
  const [cart,setCart]=useState(()=>{
    const saved=localStorage.getItem('cart')
    return saved ? JSON.parse(saved) :[];
  })
  const addToCart=(outfit:any)=>{
  
    const newCart=[...cart,outfit];
    setCart(newCart)
    localStorage.setItem('cart',JSON.stringify(newCart))
  }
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
          <Badge className="mb-4 bg-gradient-to-r from-primary to-secondary text-white">
            <Sparkles className="mr-2 h-4 w-4" />
            YOUR PERSONALIZED STYLE PROFILE
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Perfect Outfit Matches
          </h1>
          
          <p className="text-lg text-muted-foreground mb-6">
            Based on your style quiz, we've curated these stunning looks just for you. 
            Each outfit is tailored to complement your body shape and color palette.
          </p>

          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="grid sm:grid-cols-3 gap-6 text-left">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Body Shape</div>
                  <div className="font-bold text-lg">Hourglass</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Color Season</div>
                  <div className="font-bold text-lg">Autumn</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Style Type</div>
                  <div className="font-bold text-lg">Career Professional</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {recommendedOutfits.map((outfit) => (
            <Card key={outfit.id} className="overflow-hidden hover:shadow-luxury transition-all duration-300 group">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={outfit.image}
                  alt={outfit.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button 
                    size="icon" 
                    variant="secondary"
                    className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="secondary"
                    className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <Badge className="absolute top-4 left-4 bg-gradient-to-r from-primary to-secondary text-white">
                  {outfit.occasion}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl">{outfit.title}</CardTitle>
                <CardDescription className="text-base">{outfit.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="mb-4">
                  <div className="text-sm font-medium text-muted-foreground mb-2">Outfit includes:</div>
                  <div className="flex flex-wrap gap-2">
                    {outfit.items.map((item, index) => (
                      <Badge key={index} variant="outline">{item}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-2xl font-bold text-primary">{outfit.price}</span>
                  <Button className="bg-gradient-to-r from-primary to-secondary shadow-luxury" onClick={()=>{addToCart(outfit)}}>
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Shop Look
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-8 text-center">
            <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Want More Personalized Recommendations?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Book a live session with our Milan-based stylists for real-time shopping and personalized outfit creation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-secondary shadow-luxury"
                onClick={() => navigate("/live")}
              >
                Book Live Session
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/profile")}
              >
                Save to My Wardrobe
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default QuizResults;
