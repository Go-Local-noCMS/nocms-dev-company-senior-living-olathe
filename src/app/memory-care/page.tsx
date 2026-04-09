import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { ShieldCheck, Music, Palette, Brain, Heart, Users, BookOpen, Star, ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Memory Care | Golden Oaks Senior Living",
  description: "Specialized Alzheimer's and dementia care in a secure, nurturing environment with evidence-based programs at Golden Oaks.",
};

export default function MemoryCarePage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-warm-brown py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-accent/20 text-accent-light font-semibold text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full mb-6">
            <Brain className="h-4 w-4" aria-hidden="true" />
            Specialized Care
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Memory Care
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto mb-8">
            Expert Alzheimer&apos;s and dementia care in a secure, nurturing environment with structured activities, evidence-based programming, and compassionate staff trained in person-centered approaches.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/schedule-tour" className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-accent/90 transition-colors shadow-lg">
              Schedule a Tour <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="/contact" className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-white hover:text-warm-brown transition-all">
              Speak to a Specialist
            </a>
          </div>
        </div>
      </section>

      {/* Secure Environment */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3">Safe & Secure</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                A Purpose-Designed Environment
              </h2>
              <p className="text-text/70 leading-relaxed mb-6">
                Our Memory Care neighborhood is thoughtfully designed to reduce anxiety and promote orientation. Every detail &mdash; from the color-coded wayfinding to the secured outdoor gardens &mdash; is created with your loved one&apos;s safety and comfort in mind.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Secured entries and exits with discreet monitoring",
                  "Color-coded wayfinding and memory cues throughout",
                  "Enclosed therapeutic gardens for safe outdoor time",
                  "Calming, home-like interior design to reduce confusion",
                  "Small neighborhood model for familiar, intimate settings",
                  "24/7 trained memory care staff with enhanced ratios",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-text/75 text-sm">
                    <div className="h-5 w-5 rounded-full bg-accent-light flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-accent" strokeWidth={3} aria-hidden="true" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&q=80"
                alt="Secure, calming memory care environment at Golden Oaks"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* Evidence-Based Programming */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Evidence-Based Therapeutic Programs
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Our programming is grounded in research and designed to engage remaining abilities, reduce agitation, and promote moments of joy and connection.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Music, title: "Music Therapy", description: "Personalized playlists and group music sessions that tap into long-term memory and reduce anxiety." },
              { icon: Palette, title: "Art Therapy", description: "Creative expression through painting, sculpting, and collage work adapted for all cognitive levels." },
              { icon: Brain, title: "Cognitive Stimulation", description: "Structured activities designed to engage remaining abilities and slow cognitive decline." },
              { icon: Heart, title: "Reminiscence Therapy", description: "Life story work using photos, objects, and conversation to connect residents with their identity." },
            ].map((program) => (
              <div key={program.title} className="bg-white rounded-md p-8 border border-text/5 hover:shadow-lg transition-shadow">
                <div className="h-12 w-12 rounded-full bg-accent-light flex items-center justify-center mb-5">
                  <program.icon className="h-6 w-6 text-accent" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-text mb-3">{program.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Training */}
      <section className="bg-warm-brown py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: ShieldCheck, value: "CDP Certified", label: "All memory care staff hold Certified Dementia Practitioner credentials from NCCDP" },
              { icon: Users, value: "1:4 Ratio", label: "Enhanced staff-to-resident ratio for maximum personalized attention and safety" },
              { icon: BookOpen, value: "80+ Hours", label: "Annual specialized training in dementia care, behavioral approaches, and compassionate communication" },
            ].map((stat) => (
              <div key={stat.label} className="p-8">
                <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-sand" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="font-heading text-3xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-sm text-white/70 leading-relaxed">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Support */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                alt="Family support group at Golden Oaks"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3">For Families</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                You Are Not Alone in This Journey
              </h2>
              <p className="text-text/70 leading-relaxed mb-6">
                A dementia diagnosis affects the entire family. Golden Oaks provides comprehensive support resources to help you navigate this journey with confidence and peace of mind.
              </p>
              <ul className="space-y-3">
                {[
                  "Monthly family support groups led by licensed social workers",
                  "Educational workshops on dementia progression and care",
                  "24/7 access to our care team for questions and concerns",
                  "Regular care conferences with detailed progress updates",
                  "Guidance connecting with local Alzheimer's Association resources",
                  "Transition support to ease the move-in experience",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-text/75 text-sm">
                    <div className="h-5 w-5 rounded-full bg-accent-light flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-accent" strokeWidth={3} aria-hidden="true" />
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
            &ldquo;The Memory Care team showed us extraordinary patience and compassion with my grandmother. They explained everything and involved us in every care decision along the way.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Sarah Williams" className="h-14 w-14 rounded-full object-cover border-2 border-accent-light" loading="lazy" width={56} height={56} />
            <div className="text-left">
              <span className="block font-semibold text-text">Sarah Williams</span>
              <span className="text-sm text-muted">Granddaughter of a resident</span>
            </div>
          </div>
        </div>
      </section>

      <CTABanner heading="Compassionate Memory Care" subheading="Let us show you our secure, therapeutic environment designed for your loved one. Schedule a personal tour today." />
    </main>
  );
}
