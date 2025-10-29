import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import quizHeroImage from "@/assets/quiz-hero.jpg";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Quiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<'quiz' | 'email'>('quiz');
  const [bodyShape, setBodyShape] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const bodyShapeOptions = [
    "Hourglass",
    "Pear", 
    "Apple",
    "Rectangle",
    "Inverted Triangle"
  ];

  const handleBodyShapeSelect = (shape: string) => {
    setBodyShape(shape);
    setCurrentStep('email');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && bodyShape) {
      localStorage.setItem('userBodyShape', bodyShape);
      localStorage.setItem('userEmail', email);
      navigate("/quiz-results", { state: { bodyShape, email } });
    }
  };

  const handleBack = () => {
    setCurrentStep('quiz');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div 
        className="relative h-64 flex items-center justify-center"
        style={{
          backgroundImage: `url(${quizHeroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 to-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Discover Your Body Shape</h1>
          <p className="text-lg md:text-xl text-white/90">Personalized recommendations from Milan's finest stylists</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        {currentStep === 'quiz' ? (
          <Card className="max-w-2xl mx-auto shadow-luxury border-border/50">
            <CardHeader className="space-y-6">
              <div>
                <CardTitle className="text-3xl font-bold mb-2">Select Your Body Shape</CardTitle>
                <CardDescription className="text-base">Choose the silhouette that best represents your natural body shape</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {bodyShapeOptions.map((shape) => (
                  <button
                    key={shape}
                    onClick={() => handleBodyShapeSelect(shape)}
                    className="p-6 rounded-lg border-2 border-border hover:border-primary hover:bg-accent/5 transition-all duration-300 text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium group-hover:text-primary transition-colors">{shape}</span>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="max-w-2xl mx-auto shadow-luxury border-border/50">
            <CardHeader className="space-y-4">
              <button 
                onClick={handleBack}
                className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to body shape
              </button>
              <div>
                <CardTitle className="text-3xl font-bold mb-2">Get Your Personalized Results</CardTitle>
                <CardDescription className="text-base">Enter your email to receive curated outfit recommendations for your {bodyShape} body shape</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-medium">Email Address</Label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-input bg-background focus:border-primary focus:outline-none transition-colors text-base"
                  />
                </div>
                <Button 
                  type="submit"
                  disabled={!email}
                  className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90"
                >
                  View My Recommendations
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                  We respect your privacy. Your email will only be used for personalized styling recommendations.
                </p>
              </form>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Quiz;
