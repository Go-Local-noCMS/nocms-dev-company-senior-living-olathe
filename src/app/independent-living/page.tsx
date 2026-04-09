import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Home, Utensils, Dumbbell, Calendar, Car, Sparkles, Star, Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Independent Living | Golden Oaks Senior Living",
  description: "Active, maintenance-free senior living with chef-prepared dining, fitness programs, and vibrant social life at Golden Oaks.",
};

export default function IndependentLivingPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1559234938-b60fff04894d?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-primary/30 text-primary-light font-semibold text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Active Lifestyle
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Independent Living
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto mb-8">
            Spacious apartments, vibrant social life, chef-prepared dining, fitness programs, and the freedom to enjoy every day on your terms &mdash; without the hassles of home maintenance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/schedule-tour"
              className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-secondary-dark transition-colors shadow-lg"
            >
              Schedule a Tour
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-white hover:text-primary transition-all"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Everything You Need, Nothing You Don&apos;t
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Independent Living at Golden Oaks means freedom from chores, not freedom from choice. Design your days around what brings you joy.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Home, title: "Spacious Apartments", description: "Choose from beautifully designed 1 and 2-bedroom floor plans with full kitchenettes, walk-in closets, and private patios or balconies.", color: "text-primary", bg: "bg-primary-light" },
              { icon: Utensils, title: "Chef-Prepared Dining", description: "Restaurant-quality meals three times daily featuring seasonal menus, farm-fresh ingredients, and full dietary accommodations.", color: "text-secondary", bg: "bg-secondary-light" },
              { icon: Dumbbell, title: "Fitness & Wellness", description: "State-of-the-art fitness center, heated pool, yoga classes, walking trails, and personalized wellness programs.", color: "text-accent", bg: "bg-accent-light" },
              { icon: Calendar, title: "200+ Monthly Activities", description: "Art classes, book clubs, live entertainment, educational lectures, game nights, gardening, and seasonal celebrations.", color: "text-primary-dark", bg: "bg-primary-light" },
              { icon: Car, title: "Scheduled Transportation", description: "Complimentary scheduled transportation for medical appointments, shopping, dining, and community outings.", color: "text-warm-brown", bg: "bg-sand" },
              { icon: Sparkles, title: "Maintenance-Free Living", description: "Housekeeping, laundry service, all utilities included, and a dedicated maintenance team for worry-free living.", color: "text-secondary-dark", bg: "bg-secondary-light" },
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

      {/* Amenities Preview */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-primary mb-3">Community Amenities</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                Resort-Style Living, Every Day
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Heated indoor pool and spa",
                  "Beautifully landscaped courtyard gardens",
                  "Full-service salon and barbershop",
                  "Library with reading lounges",
                  "Movie theater with weekly screenings",
                  "On-site chapel and meditation room",
                  "Private dining room for celebrations",
                  "Art studio and workshop spaces",
                ].map((amenity) => (
                  <li key={amenity} className="flex items-center gap-3 text-text/75">
                    <div className="h-5 w-5 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden="true" />
                    </div>
                    {amenity}
                  </li>
                ))}
              </ul>
              <a
                href="/life-here/amenities"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
              >
                Explore All Amenities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Beautiful courtyard gardens at Golden Oaks Independent Living"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-primary-dark py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 text-accent fill-accent" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="font-heading text-2xl sm:text-3xl text-white italic leading-relaxed mb-8">
            &ldquo;Dad moved into Independent Living last year, and it&apos;s been transformative. He&apos;s exercising regularly, joined the book club, and tells me he feels like a teenager again.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
              alt="James Rodriguez"
              className="h-14 w-14 rounded-full object-cover border-2 border-sand"
              loading="lazy"
              width={56}
              height={56}
            />
            <div className="text-left">
              <span className="block font-semibold text-white">James Rodriguez</span>
              <span className="text-sm text-white/60">Son of a resident</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & CTA */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            Starting from $3,200/month
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-8">
            All-inclusive pricing covers your apartment, three daily meals, utilities, housekeeping, activities, transportation, and access to all community amenities. No hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/pricing"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-primary-dark transition-colors shadow-lg"
            >
              View Full Pricing
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="/schedule-tour"
              className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-secondary-dark transition-colors shadow-lg"
            >
              Schedule a Tour
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery Preview */}
      <PhotoGrid heading="Life in Independent Living" />

      <CTABanner heading="Ready to Live Your Best Life?" subheading="Schedule a tour and see why residents love calling Golden Oaks home." />
    </main>
  );
}
