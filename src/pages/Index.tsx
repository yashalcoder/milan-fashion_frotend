import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StyleJourney from "@/components/StyleJourney";
import Services from "@/components/Services";
import PersonalityStyles from "@/components/PersonalityStyles";
import PricingSection from "@/components/PricingSection";
import MobileApp from "@/components/MobileApp";
import Footer from "@/components/footer.jsx"
const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StyleJourney />
      <Services />
      <PersonalityStyles />
      <PricingSection />
      <MobileApp />
      <Footer/>
    </div>
  );
};

export default Index;
