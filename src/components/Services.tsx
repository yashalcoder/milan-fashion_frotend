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
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Exclusive Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Elevate your style with personalized fashion experiences crafted in the fashion capital of the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-luxury transition-all duration-300">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
