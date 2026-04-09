"use client";

import { ArrowRight } from "lucide-react";
import { LeafVinePattern } from "@/components/LeafVinePattern";

interface CareCardData {
  tag: string;
  title: string;
  description: string;
  image: string;
  href: string;
  accentColor: "primary" | "secondary" | "accent";
}

interface CareCardsProps {
  heading?: string;
  cards?: CareCardData[];
}

const defaultCards: CareCardData[] = [
  {
    tag: "Active Lifestyle",
    title: "Independent Living",
    description: "Spacious apartments, vibrant social life, fitness programs, and the freedom to enjoy every day on your terms.",
    image: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=800&q=80",
    href: "/independent-living",
    accentColor: "primary",
  },
  {
    tag: "Personalized Support",
    title: "Assisted Living",
    description: "Compassionate daily support, medication management, and health monitoring — all while honoring independence and dignity.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    href: "/assisted-living",
    accentColor: "secondary",
  },
  {
    tag: "Specialized Care",
    title: "Memory Care",
    description: "Expert dementia care in a secure, nurturing environment with structured activities and person-centered approaches.",
    image: "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&q=80",
    href: "/memory-care",
    accentColor: "accent",
  },
];

const accentClasses = {
  primary: { tag: "text-primary-light", bar: "bg-primary", hover: "group-hover:bg-primary" },
  secondary: { tag: "text-secondary-light", bar: "bg-secondary", hover: "group-hover:bg-secondary" },
  accent: { tag: "text-accent-light", bar: "bg-accent", hover: "group-hover:bg-accent" },
};

export function CareCards({
  heading = "Find the Right Fit for Your Loved One",
  cards = defaultCards,
}: CareCardsProps) {
  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <LeafVinePattern opacity={0.07} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-12"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {(cards ?? []).map((card) => {
            const colors = accentClasses[card.accentColor] || accentClasses.primary;
            return (
              <a
                key={card.title}
                href={card.href}
                className="group relative rounded-md overflow-hidden h-[480px] md:h-[520px] cursor-pointer block focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {/* Image */}
                <img
                  src={card.image}
                  alt={`${card.title} at Golden Oaks`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={600}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(50,68,49,0.88)] via-[rgba(44,34,24,0.55)_35%] via-[rgba(44,34,24,0.1)_60%] to-transparent z-[1] transition-all duration-400 group-hover:from-[rgba(50,68,49,0.92)]" />

                {/* Accent bars — top and bottom, animate width on hover */}
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-1.5 w-0 group-hover:w-full group-focus-within:w-full z-[2] ${colors.bar} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`} />
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 w-0 group-hover:w-full group-focus-within:w-full z-[2] ${colors.bar} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`} />

                {/* Content — positioned at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-[2] text-white">
                  <span className={`inline-block text-xs font-semibold tracking-[0.15em] uppercase mb-3 ${colors.tag}`}>
                    {card.tag}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-white/85 text-sm leading-relaxed mb-5 max-w-xs">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-2 bg-sand text-primary-dark font-semibold px-5 py-2.5 rounded-md text-sm opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-300 hover:bg-white">
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
