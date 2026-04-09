"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Home, DollarSign, Layers, Users } from "lucide-react";
import { LeafVinePattern } from "@/components/LeafVinePattern";

interface WhySlide {
  icon: "home" | "dollar" | "layers" | "users";
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
}

interface WhyCarouselProps {
  heading?: string;
  slides?: WhySlide[];
}

const iconMap = {
  home: Home,
  dollar: DollarSign,
  layers: Layers,
  users: Users,
};

const iconColors = ["text-primary", "text-secondary", "text-accent", "text-warm-brown"];

const defaultSlides: WhySlide[] = [
  {
    icon: "home",
    title: "A Real Home, Not a Facility",
    description: "Our warm, residential design and genuine community atmosphere make Golden Oaks feel like an extension of home, where friendships flourish and memories are made daily.",
    ctaText: "Tour Our Community",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    icon: "dollar",
    title: "Transparent Pricing, No Surprises",
    description: "We believe honest conversations about costs build trust. Our upfront pricing has no hidden fees, and we'll walk you through your options with full transparency.",
    ctaText: "View Pricing Options",
    ctaHref: "/pricing",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  },
  {
    icon: "layers",
    title: "Care That Grows With You",
    description: "As needs change, your loved one can seamlessly transition between Independent, Assisted, and Memory Care without leaving the community they've come to love.",
    ctaText: "Explore Care Levels",
    ctaHref: "/independent-living",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
  },
  {
    icon: "users",
    title: "Family Always Welcome",
    description: "We maintain an open-door policy with flexible visiting hours, family events throughout the year, and regular care updates so you stay connected and involved.",
    ctaText: "Plan Your Visit",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
  },
];

export function WhyCarousel({
  heading = "Why Families Choose Golden Oaks",
  slides = defaultSlides,
}: WhyCarouselProps) {
  const [active, setActive] = useState(0);
  const items = slides ?? [];
  if (items.length === 0) return null;

  const current = items[active];
  const Icon = iconMap[current.icon] || Home;

  const goNext = useCallback(() => setActive((p) => (p === items.length - 1 ? 0 : p + 1)), [items.length]);
  const goPrev = useCallback(() => setActive((p) => (p === 0 ? items.length - 1 : p - 1)), [items.length]);

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <LeafVinePattern opacity={0.06} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-12"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>

        <div className="flex items-center gap-6">
          {/* Prev button */}
          <button
            onClick={goPrev}
            className="hidden md:flex h-11 w-11 rounded-full border-2 border-text/15 bg-white items-center justify-center text-text/60 hover:border-primary hover:bg-primary-light hover:text-primary-dark transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Inner grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center min-w-0">
            {/* Image */}
            <div className="relative rounded-md overflow-hidden shadow-lg aspect-[4/3]">
              {items.map((slide, i) => (
                <img
                  key={slide.title}
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-600 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                  loading={i === 0 ? "eager" : "lazy"}
                  width={800}
                  height={600}
                />
              ))}
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Icon className={`h-6 w-6 ${iconColors[active % iconColors.length]}`} aria-hidden="true" />
                <h3 className="font-heading text-2xl font-bold text-text">{current.title}</h3>
              </div>
              <p className="text-text/70 leading-relaxed mb-6 max-w-md">{current.description}</p>
              <a
                href={current.ctaHref}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-primary-dark transition-colors"
              >
                {current.ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={goNext}
            className="hidden md:flex h-11 w-11 rounded-full border-2 border-text/15 bg-white items-center justify-center text-text/60 hover:border-primary hover:bg-primary-light hover:text-primary-dark transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-primary"
                  : "w-2.5 bg-text/15 hover:bg-text/25"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
