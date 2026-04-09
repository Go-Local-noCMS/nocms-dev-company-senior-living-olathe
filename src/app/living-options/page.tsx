import type { Metadata } from "next";
import { CareCards } from "@/components/CareCards";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Check, ArrowRight, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Living Options | Golden Oaks Senior Living",
  description: "Compare Independent Living, Assisted Living, and Memory Care options at Golden Oaks. Find the right fit for your loved one.",
};

export default function LivingOptionsPage() {
  const comparisonFeatures = [
    { feature: "Private Apartment/Suite", il: true, al: true, mc: true },
    { feature: "Chef-Prepared Meals (3x daily)", il: true, al: true, mc: true },
    { feature: "Housekeeping & Laundry", il: true, al: true, mc: true },
    { feature: "200+ Monthly Activities", il: true, al: true, mc: true },
    { feature: "Fitness Center & Pool", il: true, al: true, mc: false },
    { feature: "Scheduled Transportation", il: true, al: true, mc: false },
    { feature: "Medication Management", il: false, al: true, mc: true },
    { feature: "24/7 Licensed Nursing Staff", il: false, al: true, mc: true },
    { feature: "ADL Assistance", il: false, al: true, mc: true },
    { feature: "Personal Care Plans", il: false, al: true, mc: true },
    { feature: "Secure Environment", il: false, al: false, mc: true },
    { feature: "Specialized Dementia Programming", il: false, al: false, mc: true },
    { feature: "Enhanced Staff Ratio", il: false, al: false, mc: true },
    { feature: "Behavioral Health Support", il: false, al: false, mc: true },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1559234938-b60fff04894d?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Find the Right Fit for Your Loved One
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Golden Oaks offers a full continuum of care so your loved one never has to leave the community they call home, even as needs change over time.
          </p>
        </div>
      </section>

      {/* Care Cards */}
      <CareCards heading="Our Care Levels" />

      <OaksDivider />

      {/* Comparison Table */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Compare Care Levels
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            See what is included at each level of care. Every plan includes our core amenities, with additional support as needs grow.
          </p>

          <div className="bg-white rounded-md border border-text/10 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-primary-dark text-white">
                    <th className="px-6 py-4 font-heading text-sm font-semibold">Feature</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Independent Living</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Assisted Living</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Memory Care</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr key={row.feature} className={`border-b border-text/5 ${i % 2 === 0 ? "bg-white" : "bg-surface/50"}`}>
                      <td className="px-6 py-4 text-sm text-text/80 font-medium">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.il ? (
                          <div className="h-6 w-6 rounded-full bg-primary-light flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-primary" strokeWidth={3} aria-hidden="true" />
                          </div>
                        ) : (
                          <span className="text-text/20">&mdash;</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.al ? (
                          <div className="h-6 w-6 rounded-full bg-secondary-light flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-secondary" strokeWidth={3} aria-hidden="true" />
                          </div>
                        ) : (
                          <span className="text-text/20">&mdash;</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.mc ? (
                          <div className="h-6 w-6 rounded-full bg-accent-light flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-accent" strokeWidth={3} aria-hidden="true" />
                          </div>
                        ) : (
                          <span className="text-text/20">&mdash;</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-primary-dark/5 font-semibold">
                    <td className="px-6 py-4 text-sm text-text">Starting Price</td>
                    <td className="px-6 py-4 text-center text-sm text-primary-dark font-bold">$3,200/mo</td>
                    <td className="px-6 py-4 text-center text-sm text-secondary-dark font-bold">$4,500/mo</td>
                    <td className="px-6 py-4 text-center text-sm text-warm-brown font-bold">$5,800/mo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Not Sure / Respite callout */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Not Sure */}
            <div className="bg-surface rounded-md p-10 border border-text/5">
              <div className="h-14 w-14 rounded-full bg-primary-light flex items-center justify-center mb-5">
                <HelpCircle className="h-7 w-7 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text mb-4">Not Sure Which Is Right?</h3>
              <p className="text-text/70 leading-relaxed mb-6">
                Choosing the right level of care can feel overwhelming. Our admissions team offers complimentary care assessments to help you understand your loved one&apos;s needs and find the best fit &mdash; no pressure, just guidance.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-primary-dark transition-colors"
              >
                Request a Care Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Respite Care */}
            <div className="bg-secondary-light rounded-md p-10 border border-secondary/10">
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-secondary mb-3">Short-Term Stays</span>
              <h3 className="font-heading text-2xl font-bold text-text mb-4">Respite Care Available</h3>
              <p className="text-text/70 leading-relaxed mb-6">
                Need a short-term solution? Our respite care program offers temporary stays from a few days to a few weeks, giving caregivers a break while your loved one enjoys the full Golden Oaks experience.
              </p>
              <a
                href="/respite-care"
                className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-secondary-dark transition-colors"
              >
                Learn About Respite Care
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
