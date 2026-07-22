import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { BookingWidget } from "@/components/sections/BookingWidget";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FleetSection } from "@/components/sections/FleetSection";
import { PopularRoutes } from "@/components/sections/PopularRoutes";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Pune City Cab — Premium Cab Service in Pune | 24/7 Airport Taxi",
  description:
    "Book a reliable cab in Pune for airport transfers, outstation trips, local taxi and corporate travel. 15+ years of trusted service. Call +91 9307759306.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BookingWidget />
      <ServicesSection />
      <WhyChooseUs />
      <StatsSection />
      <FleetSection />
      <PopularRoutes />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <BlogSection />
      <CtaBanner />
    </>
  );
}
