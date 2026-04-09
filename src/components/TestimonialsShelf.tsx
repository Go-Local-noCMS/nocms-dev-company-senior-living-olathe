"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Play, Zap, ShieldCheck, Heart, Award } from "lucide-react";

interface TestimonialCard {
  quote: string;
  author: string;
  relationship: string;
  photo?: string;
  rating: number;
}

interface TestimonialsShelfProps {
  heading?: string;
  averageRating?: number;
  reviewCount?: number;
  reviewSource?: string;
  videoThumbnail?: string;
  videoQuote?: string;
  videoAuthor?: string;
  videoRelation?: string;
  videoAuthorPhoto?: string;
  cards?: TestimonialCard[];
}

const cardBgColors = [
  "bg-secondary-light",
  "bg-primary-light",
  "bg-[#E5CDB5]",
  "bg-[#E4C0B0]",
  "bg-accent-light",
  "bg-[#DBBAA8]",
];

const defaultCards: TestimonialCard[] = [
  {
    quote: "My mother has blossomed at Golden Oaks. The staff treats her like family, not just a resident. She's made genuine friendships and stays engaged with activities she loves.",
    author: "Margaret Chen",
    relationship: "Daughter of a resident",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
  },
  {
    quote: "Dad moved into Independent Living last year, and it's been transformative. He's exercising regularly, joined the book club, and tells me he feels like a teenager again.",
    author: "James Rodriguez",
    relationship: "Son of a resident",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
  },
  {
    quote: "The Memory Care team showed us extraordinary patience and compassion with my grandmother. They explained everything and involved us in every care decision along the way.",
    author: "Sarah Williams",
    relationship: "Granddaughter",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
  },
  {
    quote: "We toured five communities before finding Golden Oaks. The transparency, the warmth of the staff, and the quality of the dining program set them apart immediately. Mom loves it here.",
    author: "Linda Patel",
    relationship: "Daughter of a resident",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
  },
  {
    quote: "The Assisted Living program gave my husband back his confidence. The care team knows him by name, understands his routines, and treats him with such dignity.",
    author: "Dorothy Huang",
    relationship: "Wife of a resident",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    rating: 5,
  },
  {
    quote: "What impressed us most was how they handled the transition. The team made moving day feel like a celebration, not a loss. Two months in, my father says this is the happiest he's been in years.",
    author: "Robert Kim",
    relationship: "Son of a resident",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
  },
];

export function TestimonialsShelf({
  heading = "What Families Are Saying",
  averageRating = 4.8,
  reviewCount = 120,
  reviewSource = "Google",
  videoThumbnail = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
  videoQuote = "When we walked in for our first tour, Mom grabbed my hand and said 'I could see myself here.' That was six months ago, and she hasn't stopped smiling since.",
  videoAuthor = "The Martinez Family",
  videoRelation = "Independent Living resident since 2025",
  videoAuthorPhoto = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=100&q=80",
  cards = defaultCards,
}: TestimonialsShelfProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Duplicate cards for infinite scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Clone children for seamless loop
    const children = Array.from(track.children);
    children.forEach((child) => {
      const clone = child.cloneNode(true) as HTMLElement;
      track.appendChild(clone);
    });
  }, []);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-2"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>

        {/* Rating bar */}
        <div className="flex items-center justify-center gap-3 mt-2 mb-12 flex-wrap">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 text-accent fill-accent" aria-hidden="true" />
            ))}
          </div>
          <span className="font-bold text-lg text-text">{averageRating}</span>
          <span className="text-muted text-sm">from {reviewCount}+ reviews</span>
          <span className="text-muted">&middot;</span>
          <a href="#" className="text-sm text-primary underline underline-offset-2 hover:text-primary-dark transition-colors">
            Read on {reviewSource}
          </a>
        </div>

        {/* Video testimonial */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-md overflow-hidden aspect-video cursor-pointer group">
            <img
              src={videoThumbnail}
              alt={`${videoAuthor} at Golden Oaks`}
              className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
              loading="lazy"
              width={800}
              height={450}
            />
            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors z-[1]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] h-[72px] w-[72px] rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
              <Play className="h-7 w-7 text-primary-dark fill-primary-dark ml-1" aria-hidden="true" />
            </div>
          </div>
          <div className="py-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
              <Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Video Testimonial
            </span>
            <blockquote className="text-xl italic text-text/80 leading-relaxed mb-7 pl-5 border-l-[3px] border-primary-light">
              &ldquo;{videoQuote}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              {videoAuthorPhoto && (
                <img
                  src={videoAuthorPhoto}
                  alt={videoAuthor}
                  className="h-14 w-14 rounded-full object-cover border-2 border-primary-light"
                  loading="lazy"
                  width={56}
                  height={56}
                />
              )}
              <div>
                <span className="block font-semibold text-text text-lg">{videoAuthor}</span>
                <span className="text-sm text-muted">{videoRelation}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite scroll shelf */}
      <div className="relative py-2">
        <div
          ref={trackRef}
          className="flex gap-7 animate-[shelf-scroll_40s_linear_infinite] hover:[animation-play-state:paused] w-max"
        >
          {(cards ?? []).map((card, i) => (
            <div
              key={card.author + i}
              className={`${cardBgColors[i % cardBgColors.length]} rounded-md p-8 min-w-[360px] max-w-[360px] shrink-0 transition-all duration-350 hover:-translate-y-1 hover:shadow-xl hover:bg-white`}
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: card.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-accent fill-accent" aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm italic text-text/75 leading-relaxed mb-6">
                &ldquo;{card.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                {card.photo && (
                  <img
                    src={card.photo}
                    alt={`${card.author}`}
                    className="h-12 w-12 rounded-full object-cover border-2 border-secondary-light"
                    loading="lazy"
                    width={48}
                    height={48}
                  />
                )}
                <div>
                  <span className="block font-semibold text-text text-sm">{card.author}</span>
                  <span className="text-xs text-muted">{card.relationship}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accreditation badges */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-10 pt-16 flex-wrap">
          {[
            { icon: Zap, label: "State Licensed", sub: "Dept. of Health" },
            { icon: Award, label: "Best of Senior Living", sub: "SeniorAdvisor 2025" },
            { icon: ShieldCheck, label: "CARF Accredited", sub: "Continuing Accreditation" },
            { icon: Heart, label: "Caring Star 2025", sub: "Caring.com" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="h-11 w-11 rounded-full bg-surface flex items-center justify-center">
                <item.icon className="h-5 w-5 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-text/80">{item.label}</span>
                <span className="block text-xs text-muted">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
