import { Check, Star, ArrowRight } from "lucide-react";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  featured?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

interface PricingCardsProps {
  heading?: string;
  intro?: string;
  tiers?: PricingTier[];
  disclaimer?: string;
}

const defaultTiers: PricingTier[] = [
  {
    name: "Independent Living",
    price: "$3,200",
    period: "/month",
    features: [
      "Spacious 1 & 2-bedroom apartments",
      "Utilities included (electricity, water, internet)",
      "Maintenance-free living",
      "Access to fitness center and programs",
    ],
    ctaText: "Request Detailed Pricing",
    ctaHref: "/pricing",
  },
  {
    name: "Assisted Living",
    price: "$4,500",
    period: "/month",
    features: [
      "Private room with personal care",
      "Medication management & monitoring",
      "Assistance with ADLs (bathing, dressing)",
      "Three nutritious meals daily",
    ],
    featured: true,
    ctaText: "Request Detailed Pricing",
    ctaHref: "/pricing",
  },
  {
    name: "Memory Care",
    price: "$5,800",
    period: "/month",
    features: [
      "Specialized dementia care environment",
      "Trained memory care staff (enhanced ratio)",
      "Secure, therapeutic activity program",
      "Behavioral health support & monitoring",
    ],
    ctaText: "Request Detailed Pricing",
    ctaHref: "/pricing",
  },
];

export function PricingCards({
  heading = "Honest Pricing, Because Trust Starts Here",
  intro = "We believe you deserve to know what care costs upfront. No hidden fees, no surprises. Below is a starting point — every family's situation is unique, and we'll work with you to find the right plan.",
  tiers = defaultTiers,
  disclaimer = "Every family is unique. Pricing varies based on apartment size, care level, and individual needs. We're committed to walking you through every option — no pressure, just honest conversations about what works for your family.",
}: PricingCardsProps) {
  const accentBars = ["bg-primary", "bg-secondary", "bg-accent"];
  const priceColors = ["text-primary-dark", "text-secondary-dark", "text-warm-brown"];

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-4"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>
        {intro && (
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            {intro}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start max-w-5xl mx-auto">
          {(tiers ?? []).map((tier, i) => (
            <div
              key={tier.name}
              className={`relative rounded-md overflow-hidden transition-all duration-350 hover:-translate-y-1 hover:shadow-xl group ${
                tier.featured
                  ? "bg-white border-2 border-primary scale-[1.02] shadow-lg"
                  : "bg-surface border border-text/10 shadow-sm"
              }`}
            >
              {/* Top accent bar */}
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 w-0 group-hover:w-full ${accentBars[i % accentBars.length]} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`} />

              <div className="p-10">
                {tier.featured && (
                  <span className="inline-flex items-center gap-1.5 bg-primary-light text-primary-dark font-semibold text-xs px-4 py-1.5 rounded-full mb-6">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    Most Popular
                  </span>
                )}

                <h3 className="font-heading text-2xl font-bold text-text mb-5">{tier.name}</h3>

                <div className={`font-heading text-3xl font-bold mb-7 pb-5 border-b border-text/10 ${priceColors[i % priceColors.length]}`}>
                  {tier.price}
                  <span className="text-base font-normal text-muted ml-1">{tier.period}</span>
                </div>

                <ul className="space-y-0 mb-8">
                  {(tier.features ?? []).map((feature) => (
                    <li key={feature} className="flex items-center gap-3 py-2.5 border-b border-text/5 last:border-b-0 text-sm text-text/75">
                      <div className="h-5 w-5 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden="true" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.ctaHref || "/pricing"}
                  className={`block text-center font-semibold px-6 py-3.5 rounded-md text-sm transition-colors w-full ${
                    tier.featured
                      ? "bg-primary text-white hover:bg-primary-dark"
                      : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  {tier.ctaText || "Request Detailed Pricing"}
                </a>
              </div>
            </div>
          ))}
        </div>

        {disclaimer && (
          <p className="text-sm text-muted text-center italic max-w-2xl mx-auto mt-10 leading-relaxed">
            {disclaimer}
          </p>
        )}

        <div className="text-center mt-8">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-base hover:bg-secondary-dark transition-colors shadow-lg shadow-secondary/20"
          >
            Get Your Personalized Quote
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
