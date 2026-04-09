import type { Metadata } from "next";
import { TeamGrid } from "@/components/TeamGrid";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { StatsGrid } from "@/components/StatsGrid";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Heart, Users, Eye, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Golden Oaks Senior Living",
  description: "Learn about Golden Oaks' mission, history, and the compassionate team that makes our community feel like home.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-sand mb-4">Established 2010</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Where Every Day Feels Like Home
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Golden Oaks was founded on a simple belief: every person deserves to age with dignity, purpose, and joy. We are a community built around warmth, transparency, and genuine care.
          </p>
        </div>
      </section>

      {/* Our Story — Timeline */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-primary mb-3">Our Story</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                15+ Years of Compassionate Senior Living
              </h2>
              <div className="space-y-5 text-text/70 leading-relaxed">
                <p>
                  In 2010, Dr. Patricia Moreno opened the first Golden Oaks community in Oakville, California. After decades in geriatric medicine, she saw a gap between the care seniors needed and the cold, institutional environments many were offered.
                </p>
                <p>
                  Her vision was simple: build a place where she would be proud to see her own parents live. A place where the food is chef-prepared, the staff knows every resident by name, and the atmosphere feels like a warm, extended family.
                </p>
                <p>
                  Today, Golden Oaks has grown to serve hundreds of families across multiple communities while remaining true to Dr. Moreno&apos;s original promise. We are still family-led, still mission-driven, and still guided by one question: <em className="text-text font-medium not-italic">is this good enough for our own family?</em>
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                { year: "2010", event: "Golden Oaks founded in Oakville, CA with 48 residents" },
                { year: "2013", event: "Expanded to Assisted Living and Memory Care programs" },
                { year: "2016", event: "Earned first CARF Accreditation and Caring Star award" },
                { year: "2019", event: "Opened second location at Cedar Valley, OR" },
                { year: "2022", event: "Introduced evidence-based memory care programming" },
                { year: "2025", event: "Named Best of Senior Living by SeniorAdvisor for the 3rd year" },
              ].map((milestone) => (
                <div key={milestone.year} className="flex gap-5 items-start group">
                  <div className="shrink-0 w-16 h-16 rounded-full bg-primary-light flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="font-heading text-lg font-bold text-primary-dark group-hover:text-white transition-colors">{milestone.year}</span>
                  </div>
                  <div className="pt-3">
                    <p className="text-text/80 leading-relaxed">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* Core Values */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-4">
            What We Stand For
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Four core values guide every decision we make, from the care programs we design to the meals our chefs prepare.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Dignity", description: "Every resident is treated with the respect, privacy, and honor they deserve. We celebrate individuality and protect autonomy.", color: "text-secondary", bg: "bg-secondary-light" },
              { icon: Users, title: "Community", description: "We foster genuine belonging through shared meals, activities, and meaningful connections that combat isolation.", color: "text-primary", bg: "bg-primary-light" },
              { icon: Eye, title: "Transparency", description: "Honest pricing, open communication with families, and a commitment to accountability in everything we do.", color: "text-accent", bg: "bg-accent-light" },
              { icon: Sparkles, title: "Joy", description: "We believe every day should hold something to look forward to. Life at Golden Oaks is vibrant, purposeful, and full of moments that matter.", color: "text-warm-brown", bg: "bg-sand" },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-md p-8 border border-text/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`h-14 w-14 rounded-full ${value.bg} flex items-center justify-center ${value.color} mb-5 group-hover:scale-110 transition-transform`}>
                  <value.icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-text mb-3">{value.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <StatsGrid />

      {/* Team Preview */}
      <TeamGrid
        heading="Meet Our Leadership"
        subheading="Passionate professionals who bring decades of senior care experience and genuine compassion to everything they do."
      />

      <div className="bg-surface text-center py-8">
        <a
          href="/about/our-team"
          className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-md text-base hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
        >
          Meet the Full Team
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>

      <CTABanner />
    </main>
  );
}
