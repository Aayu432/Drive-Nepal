import HeroSection from "./HeroSection";
import SearchWidget from "./SearchWidget";
import FeaturedVehiclesSection from "./FeaturedVehiclesSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import HowItWorksSection from "./HowItWorksSection";
import UseCasesSection from "./UseCasesSection";
import AboutSection from "./AboutSection";
import TrustSection from "./TrustSection";
import FaqSection from "./FaqSection";
import FinalCtaSection from "./FinalCtaSection";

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
