import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import personalStylingImage from "@/assets/personal-styling.jpg";
import luxuryShoppingImage from "@/assets/luxury-shopping.jpg";
import wardrobeConsultationImage from "@/assets/wardrobe-consultation.jpg";
import bodyShapeAnalysisImage from "@/assets/body-shape-analysis.jpg";

const Services = () => {
  const services = [
    {
      image: personalStylingImage,
      title: "Personal Styling",
      description: "One-on-one consultations with expert stylists who understand your unique style and body shape."
    },
    {
      image: luxuryShoppingImage,
      title: "Luxury Shopping",
      description: "Curated shopping experiences at Milan's most exclusive boutiques on Via Montenapoleone."
    },
    {
      image: wardrobeConsultationImage,
      title: "Wardrobe Consultation",
      description: "Complete wardrobe analysis and personalized recommendations for your lifestyle."
    },
    {
      image: bodyShapeAnalysisImage,
      title: "Body Shape Analysis",
      description: "Discover your body shape and receive tailored style tips that enhance your natural beauty."
    }
  ];

  return (
    <section className="luxury-section bg-muted/20">
      <div className="luxury-container">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-heading text-5xl md:text-6xl font-light mb-6 tracking-luxury">
            Our Exclusive Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-luxury font-light">
            Elevate your style with personalized fashion experiences crafted in the fashion capital of the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="overflow-hidden luxury-card border-border/30 bg-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardHeader className="space-y-4 p-8">
                <CardTitle className="font-heading text-3xl font-normal tracking-luxury">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base leading-luxury font-light">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
