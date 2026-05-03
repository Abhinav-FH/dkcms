import { LandingNav } from "@/components/landing/nav";
import { HeroSection } from "@/components/landing/hero";
import {
  ServicesSection,
  HowItWorksSection,
  PortfolioSection,
  TestimonialsSection,
} from "@/components/landing/sections";
import { ContactSection, CTASection, LandingFooter } from "@/components/landing/contact";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div style={{ backgroundColor: "#07090c" }}>
      <LandingNav />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}
