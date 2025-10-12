import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import bodyShapesImage from "@/assets/body-shapes.jpg";
import colorPaletteImage from "@/assets/color-palette-chart.jpg";
import wardrobeDrawerImage from "@/assets/wardrobe-drawer.jpg";

const Quiz = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Quizzes & Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find your body shape, discover your color palette, and curate your wardrobe.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Body Shape Quiz */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-300 group">
            <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
              <img 
                src={bodyShapesImage}
                alt="Body Shape Types"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Body Shape Quiz</CardTitle>
              <CardDescription className="text-base">
                A quick 2-step quiz to unlock tailored tips.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/quiz/body-shape">
                <Button className="w-full bg-gradient-to-r from-primary to-secondary shadow-luxury">
                  Start Quiz
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Color Palette */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-300 group">
            <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
              <img 
                src={colorPaletteImage}
                alt="Seasonal Color Palette"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Color Palette</CardTitle>
              <CardDescription className="text-base">
                AI scan or pick your best season.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                Open Tool
              </Button>
            </CardContent>
          </Card>

          {/* My Wardrobe */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-300 group">
            <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
              <img 
                src={wardrobeDrawerImage}
                alt="Organized Wardrobe"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">My Wardrobe</CardTitle>
              <CardDescription className="text-base">
                Track items and discover outfit combos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/wardrobe">
                <Button className="w-full" variant="outline">
                  Open Wardrobe
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
