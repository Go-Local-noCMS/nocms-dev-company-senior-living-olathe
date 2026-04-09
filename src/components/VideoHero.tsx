"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, Play } from "lucide-react";

interface VideoHeroProps {
  headline?: string;
  subtitle?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  fallbackImage?: string;
  videos?: string[];
}

export function VideoHero({
  headline = "Where Every Day\nFeels Like Home",
  subtitle = "Independent Living, Assisted Living & Memory Care in a community built around warmth, dignity, and joy.",
  primaryCtaText = "Schedule a Tour",
  primaryCtaHref = "/contact",
  secondaryCtaText = "Explore Living Options",
  secondaryCtaHref = "/independent-living",
  fallbackImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80",
  videos = [],
}: VideoHeroProps) {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState<"a" | "b">("a");
  const [videoReady, setVideoReady] = useState(false);
  const indexRef = useRef(0);

  const crossfade = useCallback(() => {
    if (videos.length < 2) return;
    const nextIdx = (indexRef.current + 1) % videos.length;
    const standby = activeVideo === "a" ? videoBRef.current : videoARef.current;
    if (!standby) return;

    standby.src = videos[nextIdx];
    standby.load();

    const onCanPlay = () => {
      standby.removeEventListener("canplay", onCanPlay);
      standby.play().catch(() => {});
      setActiveVideo((prev) => (prev === "a" ? "b" : "a"));
      indexRef.current = nextIdx;
    };

    standby.addEventListener("canplay", onCanPlay);
  }, [activeVideo, videos]);

  useEffect(() => {
    if (videos.length === 0) return;
    const primary = videoARef.current;
    if (!primary) return;

    primary.src = videos[0];
    primary.load();
    primary.play().then(() => setVideoReady(true)).catch(() => {});

    const handleEnded = () => {
      if (videos.length > 1) {
        crossfade();
      } else {
        primary.play().catch(() => {});
      }
    };

    primary.addEventListener("ended", handleEnded);
    return () => primary.removeEventListener("ended", handleEnded);
  }, [videos, crossfade]);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center text-center overflow-hidden">
      {/* Fallback image (always present for mobile / reduced-motion) */}
      <img
        src={fallbackImage}
        alt="Warm community scene at Golden Oaks Senior Living"
        className="absolute inset-0 w-full h-full object-cover z-0"
        loading="eager"
        width={1920}
        height={1080}
      />

      {/* Video A */}
      <video
        ref={videoARef}
        className={`absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-[1500ms] hidden md:block motion-reduce:hidden ${
          activeVideo === "a" ? "opacity-100 z-[1]" : "opacity-0 z-0"
        }`}
        muted
        playsInline
        aria-hidden="true"
      />

      {/* Video B */}
      <video
        ref={videoBRef}
        className={`absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-[1500ms] hidden md:block motion-reduce:hidden ${
          activeVideo === "b" ? "opacity-100 z-[1]" : "opacity-0 z-0"
        }`}
        muted
        playsInline
        aria-hidden="true"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-br from-primary-dark/65 to-text/70" />

      {/* Content */}
      <div className="relative z-[3] max-w-3xl px-6 sm:px-10 py-16">
        <h1
          className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 whitespace-pre-line"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {headline}
        </h1>
        <p
          className="text-lg sm:text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto font-body"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={primaryCtaHref}
            className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg shadow-lg shadow-secondary/30 hover:bg-secondary-dark hover:shadow-xl hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            {primaryCtaText}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={secondaryCtaHref}
            className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-white hover:text-primary transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            {secondaryCtaText}
          </a>
        </div>
      </div>
    </section>
  );
}
