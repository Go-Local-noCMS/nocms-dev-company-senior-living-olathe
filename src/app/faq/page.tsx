import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTABanner } from "@/components/CTABanner";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { faqCategories } from "@/data/faq";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ | Golden Oaks Senior Living",
  description: "Answers to common questions about senior living costs, care levels, daily life, and what to expect at Golden Oaks.",
};

export default function FaqPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Find answers to the most common questions families ask about senior living, costs, daily life, and what to expect at Golden Oaks.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion categories={faqCategories} />
        </div>
      </section>

      {/* Related Resources */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-12">
            Related Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "The Family Guide to Senior Living", description: "A comprehensive guide that walks families through the decision-making process.", href: "/resources" },
              { title: "Understanding Costs & Financial Help", description: "Insurance, VA benefits, and assistance programs explained clearly.", href: "/resources/financial-help" },
              { title: "Compare Our Living Options", description: "Side-by-side comparison of Independent, Assisted, and Memory Care.", href: "/living-options" },
            ].map((resource) => (
              <a key={resource.title} href={resource.href} className="group bg-surface rounded-md p-8 border border-text/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 block">
                <BookOpen className="h-8 w-8 text-primary mb-4" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-text mb-2 group-hover:text-primary transition-colors">{resource.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed mb-4">{resource.description}</p>
                <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                  Read More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Still Have Questions?" subheading="Our team is happy to answer any questions personally. Schedule a tour or give us a call — no pressure, just helpful answers." />
    </main>
  );
}
