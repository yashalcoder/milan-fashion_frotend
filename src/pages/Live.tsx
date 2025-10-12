import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Calendar, Clock, MapPin } from "lucide-react";

const Live = () => {
  const upcomingSessions = [
    {
      date: "Tomorrow",
      time: "2:00 PM CET",
      location: "Via Montenapoleone, Milano",
      stylist: "Sofia Martinez",
      available: 5
    },
    {
      date: "Dec 15",
      time: "4:00 PM CET",
      location: "Galleria Vittorio Emanuele II",
      stylist: "Alessandro Rossi",
      available: 3
    },
    {
      date: "Dec 18",
      time: "11:00 AM CET",
      location: "Corso Como District",
      stylist: "Valentina Conti",
      available: 8
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/10 text-primary">
            <Video className="mr-2 h-4 w-4" />
            LIVE SESSIONS
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Live Styling from Milan
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join our expert stylists for real-time shopping sessions from Milan's most exclusive fashion districts
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {upcomingSessions.map((session, index) => (
            <Card key={index} className="hover:shadow-luxury transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <CardTitle className="text-2xl mb-2">Live Shopping Session</CardTitle>
                    <CardDescription className="text-base">with {session.stylist}</CardDescription>
                  </div>
                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                    {session.available} spots left
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Date</div>
                      <div className="font-medium">{session.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Time</div>
                      <div className="font-medium">{session.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Location</div>
                      <div className="font-medium text-sm">{session.location}</div>
                    </div>
                  </div>
                </div>
                <Button className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary shadow-luxury">
                  Book This Session - $89
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto mt-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <Video className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">How Live Sessions Work</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Connect via video call with your personal stylist as they walk through Milan's luxury boutiques. 
              Get real-time advice, see items up close, and shop curated pieces instantly. Each session includes 
              personalized recommendations and post-call styling guide.
            </p>
            <Button variant="outline" size="lg">
              Learn More About Live Sessions
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Live;
