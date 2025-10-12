import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Shirt, ShoppingBag, Watch, Glasses } from "lucide-react";
import outfit1 from "@/assets/outfit-1.jpg";
import outfit2 from "@/assets/outfit-2.jpg";
import outfit3 from "@/assets/outfit-3.jpg";
import outfit4 from "@/assets/outfit-4.jpg";

const Wardrobe = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const wardrobeItems = [
    {
      id: 1,
      image: outfit1,
      name: "Navy Blazer",
      category: "outerwear",
      brand: "Theory",
      season: "All Season",
      color: "Navy"
    },
    {
      id: 2,
      image: outfit2,
      name: "Cashmere Sweater",
      category: "tops",
      brand: "Loro Piana",
      season: "Fall/Winter",
      color: "Beige"
    },
    {
      id: 3,
      image: outfit3,
      name: "Silk Cocktail Dress",
      category: "dresses",
      brand: "Zimmermann",
      season: "Spring/Summer",
      color: "Rose"
    },
    {
      id: 4,
      image: outfit4,
      name: "Bomber Jacket",
      category: "outerwear",
      brand: "Golden Goose",
      season: "Spring/Fall",
      color: "Black"
    }
  ];

  const categories = [
    { name: "All Items", value: "all", icon: ShoppingBag },
    { name: "Tops", value: "tops", icon: Shirt },
    { name: "Outerwear", value: "outerwear", icon: Shirt },
    { name: "Dresses", value: "dresses", icon: Shirt },
    { name: "Accessories", value: "accessories", icon: Watch }
  ];

  const filteredItems = selectedCategory === "all" 
    ? wardrobeItems 
    : wardrobeItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              My Wardrobe
            </h1>
            <p className="text-lg text-muted-foreground">
              Track your items and discover new outfit combinations
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-secondary shadow-luxury">
            <Plus className="mr-2 h-5 w-5" />
            Add Item
          </Button>
        </div>

        <Tabs defaultValue="items" className="mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="items">My Items</TabsTrigger>
            <TabsTrigger value="outfits">Saved Outfits</TabsTrigger>
          </TabsList>

          <TabsContent value="items" className="mt-8">
            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.value)}
                  className={selectedCategory === category.value ? "bg-gradient-to-r from-primary to-secondary" : ""}
                >
                  <category.icon className="mr-2 h-4 w-4" />
                  {category.name}
                </Button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-luxury transition-all duration-300 group">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-foreground">
                      {item.category}
                    </Badge>
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">{item.brand}</Badge>
                      <Badge variant="outline" className="text-xs">{item.color}</Badge>
                      <Badge variant="outline" className="text-xs">{item.season}</Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="outfits" className="mt-8">
            <div className="text-center py-12">
              <Glasses className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No Saved Outfits Yet</h3>
              <p className="text-muted-foreground mb-6">
                Start creating outfit combinations from your wardrobe items
              </p>
              <Button className="bg-gradient-to-r from-primary to-secondary shadow-luxury">
                Create First Outfit
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <Card className="mt-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{wardrobeItems.length}</div>
                <div className="text-muted-foreground">Total Items</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">0</div>
                <div className="text-muted-foreground">Outfit Combinations</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">2</div>
                <div className="text-muted-foreground">Seasons Covered</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Wardrobe;
