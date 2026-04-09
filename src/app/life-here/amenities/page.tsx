import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { PhotoGrid } from "@/components/PhotoGrid";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Dumbbell, Flower2, Scissors, BookOpen, Clapperboard, Waves, TreePine, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Amenities | Golden Oaks Senior Living",
  description: "Explore fitness centers, gardens, salon services, libraries, and more at Golden Oaks Senior Living.",
};

export default function AmenitiesPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Community Amenities
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Golden Oaks was designed with the comforts of a luxury resort and the warmth of home. Explore the amenities that make every day extraordinary.
          </p>
        </div>
      </section>

      {/* Amenity Cards Grid */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art equipment, personal training, group classes, and physical therapy — all designed for seniors.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80" },
              { icon: Flower2, title: "Courtyard Gardens", description: "Beautifully landscaped therapeutic gardens with walking paths, seating areas, raised garden beds, and water features.", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80" },
              { icon: Scissors, title: "Salon & Barbershop", description: "Full-service on-site salon offering haircuts, styling, manicures, pedicures, and spa treatments.", image: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=400&q=80" },
              { icon: BookOpen, title: "Library & Lounge", description: "Quiet reading room stocked with books, magazines, puzzles, and comfortable seating for relaxation.", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80" },
              { icon: Clapperboard, title: "Movie Theater", description: "Comfortable theater with weekly screenings of classic and contemporary films, plus special movie events.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=80" },
              { icon: Waves, title: "Heated Pool & Spa", description: "Indoor heated pool for aquatic exercise and relaxation, plus a therapeutic spa and hot tub.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80" },
              { icon: TreePine, title: "Walking Paths", description: "Scenic outdoor walking trails through gardens and wooded areas, with benches and rest stops along the way.", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80" },
              { icon: Flower2, title: "Chapel & Meditation", description: "Non-denominational chapel and quiet meditation room for spiritual reflection, services, and prayer groups.", image: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=400&q=80" },
            ].map((amenity) => (
              <div key={amenity.title} className="group bg-surface rounded-md overflow-hidden border border-text/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-48 overflow-hidden">
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={400}
                    height={300}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center">
                      <amenity.icon className="h-5 w-5 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-text">{amenity.title}</h3>
                  </div>
                  <p className="text-sm text-text/65 leading-relaxed">{amenity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <PhotoGrid heading="Explore Our Community" description="A visual tour of the spaces, gardens, and gathering places that make Golden Oaks special." />

      {/* Virtual Tour CTA */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            See It All in Person
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-8">
            Photos only tell part of the story. Schedule a tour to walk the grounds, meet the staff, taste the food, and feel the warmth of our community firsthand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/schedule-tour"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-primary-dark transition-colors shadow-lg"
            >
              Schedule an In-Person Tour
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-secondary-dark transition-colors shadow-lg"
            >
              View Floor Plans & Pricing
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
