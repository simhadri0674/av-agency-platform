import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientLogoStrip } from "@/components/sections/ClientLogoStrip";
import { StatsBar } from "@/components/sections/StatsBar";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { AISolutionsGrid } from "@/components/sections/AISolutionsGrid";
import { LiveDemoSection } from "@/components/sections/LiveDemoSection";
import { FeaturedPOCs } from "@/components/sections/FeaturedPOCs";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A1B]">
      <Navbar />
      <main>
        <HeroSection />
        <ClientLogoStrip />
        <StatsBar />
        <WhatWeDo />
        <AISolutionsGrid />
        <LiveDemoSection />
        <FeaturedPOCs />
        <TechStackSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
