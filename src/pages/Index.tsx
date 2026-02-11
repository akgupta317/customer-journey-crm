import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import SolutionSection from "@/components/landing/SolutionSection";
import WhoItsForSection from "@/components/landing/WhoItsForSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import SocialProofSection from "@/components/landing/SocialProofSection";
import ComparisonTable from "@/components/landing/ComparisonTable";
import ROICalculator from "@/components/landing/ROICalculator";
import PricingSection from "@/components/landing/PricingSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <WhoItsForSection />
      <HowItWorksSection />
      <FeaturesGrid />
      <SocialProofSection />
      <ComparisonTable />
      <ROICalculator />
      <PricingSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
};

export default Index;
