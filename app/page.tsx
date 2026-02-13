import HeroSection from "./components/HeroSection";
import PainPointsSection from "./components/PainPointsSection";
import BookShowcase from "./components/BookShowcase";
import BenefitsSection from "./components/BenefitsSection";
import AuthorSection from "./components/AuthorSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import StickyMobileCTA from "./components/StickyMobileCTA";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <PainPointsSection />
        <BookShowcase />
        <BenefitsSection />
        <AuthorSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <StickyMobileCTA />
    </>
  );
}
