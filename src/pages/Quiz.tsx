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
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Style Assessment Tools
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover your body shape, explore your color palette, and organize your wardrobe with precision.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Body Shape Quiz */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-500 group border-border/50">
            <div className="aspect-square overflow-hidden bg-muted">
              <img 
                src={bodyShapesImage}
                alt="Body Shape Assessment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <CardHeader className="space-y-3">
              <CardTitle className="text-2xl font-bold">Body Shape Assessment</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Discover your silhouette and receive tailored styling recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/quiz/body-shape">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-11">
                  Begin Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Color Palette */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-500 group border-border/50">
            <div className="aspect-square overflow-hidden bg-muted">
              <img 
                src={colorPaletteImage}
                alt="Seasonal Color Analysis"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <CardHeader className="space-y-3">
              <CardTitle className="text-2xl font-bold">Color Analysis</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                AI-powered seasonal color matching for your complexion.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full border-2 hover:bg-accent h-11" variant="outline">
                Launch Tool
              </Button>
            </CardContent>
          </Card>

          {/* My Wardrobe */}
          <Card className="overflow-hidden hover:shadow-luxury transition-all duration-500 group border-border/50">
            <div className="aspect-square overflow-hidden bg-muted">
              <img 
                src={wardrobeDrawerImage}
                alt="Digital Wardrobe"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <CardHeader className="space-y-3">
              <CardTitle className="text-2xl font-bold">Digital Wardrobe</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Catalog your collection and generate endless outfit combinations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/wardrobe">
                <Button className="w-full border-2 hover:bg-accent h-11" variant="outline">
                  Access Wardrobe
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
