import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StyleJourney from "@/components/StyleJourney";
import Services from "@/components/Services";
import BodyShapes from "@/components/BodyShapes";
import PricingSection from "@/components/PricingSection";
import MobileApp from "@/components/MobileApp";
import Footer from "@/components/Footer";
const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StyleJourney />
      <BodyShapes />
      <Services />
      <PricingSection />
      <MobileApp />
      <Footer/>
    </div>
  );
};

export default Index;
