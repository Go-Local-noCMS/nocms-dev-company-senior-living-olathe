import type { Metadata } from "next";
import { VideoHero } from "@/components/VideoHero";
import { CareCards } from "@/components/CareCards";
import { StatsGrid } from "@/components/StatsGrid";
import { WhyCarousel } from "@/components/WhyCarousel";
import { PricingCards } from "@/components/PricingCards";
import { TestimonialsShelf } from "@/components/TestimonialsShelf";
import { PhotoGrid } from "@/components/PhotoGrid";
import { CrisisBand } from "@/components/CrisisBand";
import { ResourceRows } from "@/components/ResourceRows";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";

export const metadata: Metadata = {
  title: "Golden Oaks Senior Living | Where Every Day Feels Like Home",
  description: "Independent Living, Assisted Living & Memory Care in a community built around warmth, dignity, and joy. Schedule a tour today.",
  openGraph: {
    title: "Golden Oaks Senior Living",
    description: "Where Every Day Feels Like Home. Independent Living, Assisted Living & Memory Care.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main id="main-content">
      <VideoHero />
      <OaksDivider />
      <CareCards />
      <StatsGrid />
      <WhyCarousel />
      <PricingCards />
      <TestimonialsShelf />
      <PhotoGrid />
      <CrisisBand />
      <ResourceRows />
      <CTABanner />
    </main>
  );
}
