import Hero from "../components/home/Hero";
import StatsSection from "../components/home/StatsSection";
import ServicesSection from "../components/home/ServicesSection";
import ProcessSection from "../components/home/ProcessSection";
import PortfolioPreview from "../components/home/PortfolioPreview";
import TestimonialsSection from "../components/home/TestimonialsSection";
import TechStack from "../components/home/TechStack";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <PortfolioPreview />
      <TestimonialsSection />
      <TechStack />
      <CTASection />
    </>
  );
}
