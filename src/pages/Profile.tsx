import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Ruler, Palette, ShoppingBag, Settings } from "lucide-react";

const Profile = () => {
  const wardrobeItems = [
    { category: "Tops", count: 24 },
    { category: "Bottoms", count: 18 },
    { category: "Dresses", count: 12 },
    { category: "Outerwear", count: 8 },
    { category: "Shoes", count: 15 },
    { category: "Accessories", count: 32 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                  <AvatarFallback>
                    <User className="h-12 w-12" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
                  <p className="text-muted-foreground mb-4">Manage your style profile and wardrobe</p>
                  <div className="flex gap-2">
                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                      Premium Member
                    </Badge>
                    <Badge variant="outline">Body Shape: Hourglass</Badge>
                    <Badge variant="outline">Season: Autumn</Badge>
                  </div>
                </div>
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="hover:shadow-card transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-primary" />
                  Body Shape
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-2">Hourglass</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Balanced proportions with defined waist
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  View Tips
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" />
                  Color Palette
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-2">Autumn</p>
                <div className="flex gap-2 mb-4">
                  <div className="h-8 w-8 rounded-full bg-amber-700" />
                  <div className="h-8 w-8 rounded-full bg-orange-600" />
                  <div className="h-8 w-8 rounded-full bg-emerald-700" />
                  <div className="h-8 w-8 rounded-full bg-rose-900" />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  View Palette
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Wardrobe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-2">109 Items</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Last updated 2 days ago
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Manage Items
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>My Wardrobe Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wardrobeItems.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center p-4 rounded-lg border hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <span className="font-medium">{item.category}</span>
                    <Badge variant="secondary">{item.count} items</Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 bg-gradient-to-r from-primary to-secondary shadow-luxury">
                Add New Items
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Profile;
