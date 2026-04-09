import { Heart, Phone, ArrowRight } from "lucide-react";

interface CrisisBandProps {
  heading?: string;
  description?: string;
  phone?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function CrisisBand({
  heading = "Need Care for Your Loved One Quickly?",
  description = "You don't have to figure this out alone. Our admissions team understands the urgency and will walk through your options with care and clarity.",
  phone = "(555) 123-4567",
  ctaText = "Get Help Now",
  ctaHref = "/contact",
}: CrisisBandProps) {
  return (
    <section className="bg-primary-dark relative overflow-hidden py-20 lg:py-24">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Pulsing icon */}
        <div className="relative h-20 w-20 mx-auto mb-7">
          <div className="absolute inset-0 rounded-full bg-secondary flex items-center justify-center">
            <Heart className="h-9 w-9 text-white" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="absolute -inset-1.5 rounded-full border-2 border-secondary animate-[crisis-pulse_2.5s_ease-out_infinite]" />
        </div>

        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
          {heading}
        </h3>
        <p className="text-lg text-white/65 leading-relaxed mb-7 max-w-lg mx-auto">
          {description}
        </p>

        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          className="inline-flex items-center gap-3 text-3xl font-bold text-sand hover:text-white transition-colors mb-5"
        >
          <Phone className="h-7 w-7" aria-hidden="true" />
          {phone}
        </a>

        <br />

        <a
          href={ctaHref}
          className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-base hover:bg-secondary-dark transition-colors shadow-lg shadow-secondary/30 mt-2"
        >
          {ctaText}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
