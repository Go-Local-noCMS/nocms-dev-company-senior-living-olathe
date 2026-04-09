import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Heart, Pill, Clock, Users, ShieldCheck, Activity, Star, ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Assisted Living | Golden Oaks Senior Living",
  description: "Compassionate daily support, medication management, and personalized care in a warm, home-like environment at Golden Oaks.",
};

export default function AssistedLivingPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-secondary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-secondary/30 text-secondary-light font-semibold text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full mb-6">
            <Heart className="h-4 w-4" aria-hidden="true" />
            Personalized Support
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Assisted Living
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto mb-8">
            Compassionate daily support, medication management, and 24/7 nursing care &mdash; all while honoring your loved one&apos;s independence and dignity in a warm, home-like setting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/schedule-tour" className="inline-flex items-center gap-2 bg-sand text-secondary-dark font-semibold px-8 py-4 rounded-md text-lg hover:bg-white transition-colors shadow-lg">
              Schedule a Tour <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="/pricing" className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-white hover:text-secondary transition-all">
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Care Features */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Care That Honors Independence
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Our Assisted Living program is designed around each resident&apos;s unique needs, providing just the right level of support while encouraging autonomy and engagement.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Pill, title: "Medication Management", description: "Licensed nurses manage and administer all medications on schedule, track side effects, and coordinate with physicians to ensure optimal health outcomes.", color: "text-secondary", bg: "bg-secondary-light" },
              { icon: Heart, title: "ADL Assistance", description: "Compassionate help with activities of daily living including bathing, dressing, grooming, and mobility — always with dignity and respect for personal preferences.", color: "text-primary", bg: "bg-primary-light" },
              { icon: Clock, title: "24/7 Nursing Coverage", description: "Licensed nurses and trained caregivers are on-site around the clock, providing peace of mind for residents and families at every hour.", color: "text-accent", bg: "bg-accent-light" },
              { icon: ShieldCheck, title: "Health Monitoring", description: "Regular health assessments, vital sign monitoring, fall prevention programs, and coordination with your loved one's healthcare providers.", color: "text-primary-dark", bg: "bg-primary-light" },
              { icon: Activity, title: "Therapy Services", description: "On-site physical, occupational, and speech therapy to help residents maintain and improve their functional abilities and quality of life.", color: "text-warm-brown", bg: "bg-sand" },
              { icon: Users, title: "Social Engagement", description: "Full access to 200+ monthly activities, dining programs, social events, and outings designed to keep residents active and connected.", color: "text-secondary-dark", bg: "bg-secondary-light" },
            ].map((feature) => (
              <div key={feature.title} className="bg-surface rounded-md p-8 border border-text/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className={`h-14 w-14 rounded-full ${feature.bg} flex items-center justify-center ${feature.color} mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-text mb-3">{feature.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* Staff Ratio Highlight */}
      <section className="bg-secondary py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "1:6", label: "Staff-to-Resident Ratio", sub: "Industry-leading personalized attention" },
              { value: "24/7", label: "Licensed Nursing Coverage", sub: "Always available for care and emergencies" },
              { value: "100%", label: "Personalized Care Plans", sub: "Customized to each resident's needs" },
            ].map((stat) => (
              <div key={stat.label} className="p-8">
                <p className="font-heading text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-lg font-semibold text-white mb-1">{stat.label}</p>
                <p className="text-sm text-white/65">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Involvement */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                alt="Family visiting loved one at Golden Oaks"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-secondary mb-3">Family-Centered Care</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                You&apos;re Part of the Care Team
              </h2>
              <p className="text-text/70 leading-relaxed mb-6">
                At Golden Oaks, we believe families are essential partners in care. We maintain open communication, involve you in care plan decisions, and welcome you to be as present as you want to be.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Regular care conferences and progress updates",
                  "Digital family portal for real-time communication",
                  "Flexible visiting hours and guest suites",
                  "Family events and celebrations throughout the year",
                  "Support groups for caregivers and family members",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-text/75 text-sm">
                    <div className="h-5 w-5 rounded-full bg-secondary-light flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-secondary" strokeWidth={3} aria-hidden="true" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 text-accent fill-accent" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="font-heading text-2xl sm:text-3xl text-text italic leading-relaxed mb-8">
            &ldquo;The Assisted Living program gave my husband back his confidence. The care team knows him by name, understands his routines, and treats him with such dignity.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80" alt="Dorothy Huang" className="h-14 w-14 rounded-full object-cover border-2 border-secondary-light" loading="lazy" width={56} height={56} />
            <div className="text-left">
              <span className="block font-semibold text-text">Dorothy Huang</span>
              <span className="text-sm text-muted">Wife of a resident</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            Starting from $4,500/month
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-8">
            All-inclusive pricing covers your private room, personalized care plan, three daily meals, medication management, activities, and 24/7 nursing support. Rates adjust based on individual care needs.
          </p>
          <a href="/pricing" className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-secondary-dark transition-colors shadow-lg shadow-secondary/20">
            Get Personalized Pricing <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CTABanner heading="Personalized Care Starts Here" subheading="Talk to our admissions team to learn how we can support your loved one with compassion and expertise." variant="secondary" />
    </main>
  );
}
