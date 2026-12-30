import HeroSection from "../features/homepage/HeroSection";
import SearchWidget from "../features/homepage/SearchWidget";
import FeaturedVehiclesSection from "../features/homepage/FeaturedVehiclesSection";
import WhyChooseUsSection from "../features/homepage/WhyChooseUsSection";
import HowItWorksSection from "../features/homepage/HowItWorksSection";
import UseCasesSection from "../features/homepage/UseCasesSection";
import AboutSection from "../features/homepage/AboutSection";
import TrustSection from "../features/homepage/TrustSection";
import FaqSection from "../features/homepage/FaqSection";
import FinalCtaSection from "../features/homepage/FinalCtaSection";

/**
 * DriveNP homepage. Sections render in the order defined by the UI/UX spec:
 * hero → search → featured fleet → why choose → how it works → use cases →
 * about → trust → FAQ → final CTA.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SearchWidget />
      <FeaturedVehiclesSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <UseCasesSection />
      <AboutSection />
      <TrustSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
