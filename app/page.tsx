import { Hero } from "@/components/sections/Hero";
import { SymptomRouter } from "@/components/sections/SymptomRouter";
import { DiagnosisFeature } from "@/components/sections/DiagnosisFeature";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PhotoBreak } from "@/components/sections/PhotoBreak";
import { WhyUs } from "@/components/sections/WhyUs";
import { TaglineReveal } from "@/components/sections/TaglineReveal";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SymptomRouter />
      <DiagnosisFeature />
      <ServicesSection />
      <PhotoBreak />
      <WhyUs />
      <TaglineReveal />
      <ReviewsSection />
      <LocationSection />
      <HowItWorks />
      <FinalCTA />
    </>
  );
}
