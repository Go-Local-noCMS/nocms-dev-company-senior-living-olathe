"use client";

import { useState, useCallback } from "react";
import { PricingCards } from "@/components/PricingCards";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Check, ArrowRight, Send } from "lucide-react";

export default function PricingPage() {
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleQuoteSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
  }, []);

  const comparisonFeatures = [
    { feature: "Private Apartment/Suite", il: true, al: true, mc: true },
    { feature: "Chef-Prepared Meals (3x daily)", il: true, al: true, mc: true },
    { feature: "Utilities (Electric, Water, Internet)", il: true, al: true, mc: true },
    { feature: "Housekeeping & Laundry", il: true, al: true, mc: true },
    { feature: "200+ Monthly Activities", il: true, al: true, mc: true },
    { feature: "Fitness Center & Pool Access", il: true, al: true, mc: false },
    { feature: "Scheduled Transportation", il: true, al: true, mc: false },
    { feature: "Emergency Response System", il: true, al: true, mc: true },
    { feature: "Medication Management", il: false, al: true, mc: true },
    { feature: "24/7 Licensed Nursing Staff", il: false, al: true, mc: true },
    { feature: "ADL Assistance", il: false, al: true, mc: true },
    { feature: "Personalized Care Plans", il: false, al: true, mc: true },
    { feature: "Therapy Services Access", il: false, al: true, mc: true },
    { feature: "Secure Environment", il: false, al: false, mc: true },
    { feature: "Specialized Memory Care Programs", il: false, al: false, mc: true },
    { feature: "Enhanced Staff Ratio (1:4)", il: false, al: false, mc: true },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Honest Pricing, Because Trust Starts Here
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            We believe you deserve to know what care costs upfront. Transparent, all-inclusive pricing with no hidden fees and no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <PricingCards />

      <OaksDivider />

      {/* Detailed Comparison Table */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            What&apos;s Included in Every Plan
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            Detailed comparison of services and amenities across all care levels.
          </p>

          <div className="bg-white rounded-md border border-text/10 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-primary-dark text-white">
                    <th className="px-6 py-4 font-heading text-sm font-semibold">Feature</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Independent<br /><span className="font-normal text-xs text-white/70">From $3,200/mo</span></th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Assisted<br /><span className="font-normal text-xs text-white/70">From $4,500/mo</span></th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold text-center">Memory Care<br /><span className="font-normal text-xs text-white/70">From $5,800/mo</span></th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr key={row.feature} className={`border-b border-text/5 ${i % 2 === 0 ? "bg-white" : "bg-surface/50"}`}>
                      <td className="px-6 py-3.5 text-sm text-text/80 font-medium">{row.feature}</td>
                      <td className="px-6 py-3.5 text-center">
                        {row.il ? (
                          <div className="h-6 w-6 rounded-full bg-primary-light flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-primary" strokeWidth={3} aria-hidden="true" />
                          </div>
                        ) : (
                          <span className="text-text/20">&mdash;</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        {row.al ? (
                          <div className="h-6 w-6 rounded-full bg-secondary-light flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-secondary" strokeWidth={3} aria-hidden="true" />
                          </div>
                        ) : (
                          <span className="text-text/20">&mdash;</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-center">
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
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Assistance Callout */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            Need Help Understanding Costs?
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-8">
            We offer guidance on long-term care insurance, VA benefits, Medicaid, bridge loans, and other financial assistance programs. Our team will help you explore every option.
          </p>
          <a
            href="/resources/financial-help"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
          >
            Explore Financial Resources
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Request Quote Form */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Request a Personalized Quote
          </h2>
          <p className="text-lg text-text/70 text-center max-w-xl mx-auto leading-relaxed mb-12">
            Every family&apos;s situation is unique. Tell us a bit about your needs and we will provide a detailed, personalized pricing breakdown.
          </p>

          {quoteSubmitted ? (
            <div className="bg-primary-light rounded-md p-12 text-center">
              <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                <Send className="h-8 w-8 text-white" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-text mb-4">Quote Request Received!</h3>
              <p className="text-text/70 leading-relaxed max-w-md mx-auto">
                Thank you. Our team will prepare a personalized pricing plan and reach out within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleQuoteSubmit} className="bg-white rounded-md p-8 border border-text/5 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="quote-name" className="block text-sm font-semibold text-text/80 mb-1.5">Your Name *</label>
                  <input type="text" id="quote-name" required placeholder="First and last name" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-sm font-semibold text-text/80 mb-1.5">Email *</label>
                  <input type="email" id="quote-email" required placeholder="you@example.com" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                </div>
              </div>
              <div>
                <label htmlFor="quote-phone" className="block text-sm font-semibold text-text/80 mb-1.5">Phone</label>
                <input type="tel" id="quote-phone" placeholder="(555) 000-0000" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
              </div>
              <div>
                <label htmlFor="quote-interest" className="block text-sm font-semibold text-text/80 mb-1.5">Care Level of Interest</label>
                <select id="quote-interest" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body">
                  <option value="">Select...</option>
                  <option value="independent">Independent Living</option>
                  <option value="assisted">Assisted Living</option>
                  <option value="memory">Memory Care</option>
                  <option value="multiple">Multiple / Not Sure</option>
                </select>
              </div>
              <div>
                <label htmlFor="quote-notes" className="block text-sm font-semibold text-text/80 mb-1.5">Anything Else?</label>
                <textarea id="quote-notes" rows={3} placeholder="Tell us about your situation or any specific questions..." className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body resize-y" />
              </div>
              <button type="submit" className="w-full bg-secondary text-white font-semibold py-4 rounded-md text-lg hover:bg-secondary-dark hover:-translate-y-0.5 transition-all shadow-lg shadow-secondary/20">
                Request My Personalized Quote
              </button>
            </form>
          )}

          <p className="text-sm text-muted text-center italic mt-6">
            Every family is unique. Pricing varies based on apartment size, care level, and individual needs. We are committed to walking you through every option with full transparency.
          </p>
        </div>
      </section>

      <CTABanner heading="Let's Talk About Your Options" subheading="Every family's situation is unique. Our team will create a personalized pricing plan that works for you." variant="secondary" />
    </main>
  );
}
