import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Sparkles } from "lucide-react";

const QuizSubscription = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bodyShape = location.state?.bodyShape || localStorage.getItem('userBodyShape') || "";
  const email = location.state?.email || localStorage.getItem('userEmail') || "";
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async (plan: 'monthly' | 'annual') => {
    setIsProcessing(true);
    
    // Store subscription status
    localStorage.setItem('hasSubscription', 'true');
    localStorage.setItem('subscriptionPlan', plan);
    localStorage.setItem('subscriptionDate', new Date().toISOString());
    
    // Simulate payment processing
    setTimeout(() => {
      navigate("/quiz-results", { 
        state: { bodyShape, email, subscribed: true } 
      });
    }, 1500);
  };

  const features = [
    "Personalized body shape recommendations",
    "Curated outfit collections from Milan",
    "Shop by style personality",
    "Unlimited wardrobe access",
    "Live styling consultations",
    "Exclusive designer discounts",
    "Priority customer support",
    "Monthly style updates"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-gold text-foreground">
              <Sparkles className="mr-2 h-4 w-4" />
              UNLOCK YOUR STYLE PROFILE
            </Badge>
            <h1 className="font-heading text-4xl md:text-6xl font-light mb-6 tracking-luxury">
              Complete Your Style Journey
            </h1>
            <p className="text-muted-foreground text-lg leading-luxury font-light max-w-2xl mx-auto">
              Subscribe to unlock personalized recommendations for your <span className="font-medium text-foreground">{bodyShape}</span> body shape
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Monthly Plan */}
            <Card className="relative overflow-hidden border-border/50 hover:shadow-luxury transition-all duration-500">
              <CardHeader className="space-y-4 pb-8">
                <CardTitle className="font-heading text-2xl font-light tracking-luxury">Monthly Access</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-light">$29</span>
                  <span className="text-muted-foreground font-light">/month</span>
                </div>
                <CardDescription className="text-base leading-relaxed font-light">
                  Perfect for exploring your personal style
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm font-light leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe('monthly')}
                  disabled={isProcessing}
                  className="w-full h-12 font-light tracking-wide uppercase"
                  variant="outline"
                >
                  {isProcessing ? 'Processing...' : 'Start Monthly'}
                </Button>
              </CardContent>
            </Card>

            {/* Annual Plan - Featured */}
            <Card className="relative overflow-hidden border-accent/50 hover:shadow-luxury transition-all duration-500 shadow-lg">
              <div className="absolute top-0 right-0 bg-gradient-gold text-foreground px-4 py-1 text-xs font-medium uppercase tracking-wide">
                Best Value
              </div>
              <CardHeader className="space-y-4 pb-8 pt-8">
                <div className="flex items-center gap-2">
                  <Crown className="h-6 w-6 text-accent" />
                  <CardTitle className="font-heading text-2xl font-light tracking-luxury">Annual Membership</CardTitle>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-light">$249</span>
                  <span className="text-muted-foreground font-light">/year</span>
                </div>
                <CardDescription className="text-base leading-relaxed font-light">
                  Save $99 with annual membership
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm font-light leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe('annual')}
                  disabled={isProcessing}
                  className="w-full h-12 bg-gradient-gold text-foreground font-light tracking-wide uppercase hover:opacity-90"
                >
                  {isProcessing ? 'Processing...' : 'Start Annual'}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground font-light">
              All plans include a 14-day money-back guarantee. Cancel anytime.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default QuizSubscription;
