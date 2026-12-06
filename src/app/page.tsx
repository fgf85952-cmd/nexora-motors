import React from "react";
import { SplashIntro } from "@/components/SplashIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BrandReelSection } from "@/components/BrandReelSection";
import { InventorySection } from "@/components/InventorySection";
import { AboutSection } from "@/components/AboutSection";
import { EditorialNewsSection } from "@/components/EditorialNewsSection";
import { SplitShowcaseSection } from "@/components/SplitShowcaseSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { VehicleModal } from "@/components/VehicleModal";
import { AuthAndPortal } from "@/components/AuthAndPortal";

export default function HomePage() {
  return (
    <>
      <SplashIntro />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <BrandReelSection />
        <EditorialNewsSection />
        <InventorySection />
        <AboutSection />
        <SplitShowcaseSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
