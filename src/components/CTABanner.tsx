import { ArrowRight, Phone } from "lucide-react";
import { LeafVinePattern } from "@/components/LeafVinePattern";

interface CTABannerProps {
  heading?: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
  phone?: string;
  variant?: "primary" | "secondary";
}

export function CTABanner({
  heading = "Ready to Find the Right Fit?",
  subheading = "Schedule a personal tour and experience the warmth, care, and vibrant lifestyle that sets Golden Oaks apart.",
  ctaText = "Schedule Your Tour",
  ctaHref = "/contact",
  phone = "(555) 123-4567",
  variant = "primary",
}: CTABannerProps) {
  const isPrimary = variant === "primary";

  return (
    <section
      className={`relative py-24 lg:py-32 overflow-hidden ${
        isPrimary
          ? "bg-gradient-to-br from-primary via-primary to-primary-dark"
          : "bg-secondary"
      }`}
    >
      <LeafVinePattern
        opacity={0.05}
        className={isPrimary ? "text-white" : "text-white"}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>
        <p
          className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {subheading}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={ctaHref}
            className={`inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-md text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isPrimary
                ? "bg-accent text-primary-dark shadow-accent/25 hover:shadow-accent/35 focus-visible:ring-accent focus-visible:ring-offset-primary"
                : "bg-white text-secondary shadow-white/15 focus-visible:ring-white focus-visible:ring-offset-secondary"
            }`}
          >
            {ctaText}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-2 border border-white/20 text-white/80 font-medium px-8 py-4 rounded-md text-lg hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {phone}
          </a>
        </div>
      </div>
    </section>
  );
}
