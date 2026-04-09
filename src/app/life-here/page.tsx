import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { PhotoGrid } from "@/components/PhotoGrid";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { activities } from "@/data/activities";
import { ActivityCard } from "@/components/ActivityCard";
import { Sunrise, Coffee, Sun, Sunset, Moon, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Life Here | Golden Oaks Senior Living",
  description: "Discover the vibrant daily life at Golden Oaks with 200+ monthly activities, wellness programs, and social events.",
};

export default function LifeHerePage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            A Day in the Life at Golden Oaks
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            From morning yoga to evening socials, every day brings something to look forward to. Our residents enjoy a vibrant calendar of 200+ monthly activities, wellness programs, and opportunities to build lasting friendships.
          </p>
        </div>
      </section>

      {/* Activity Categories */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Activities for Every Interest
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Whether you love fitness, art, music, gardening, or socializing, there is always something happening at Golden Oaks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity) => (
              <ActivityCard
                key={activity.name}
                name={activity.name}
                category={activity.category}
                image={activity.image}
                description={activity.description}
              />
            ))}
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* A Typical Day Timeline */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            A Typical Day
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Every day is unique and residents choose their own level of participation, but here is a glimpse at what a day at Golden Oaks might look like.
          </p>

          <div className="space-y-0">
            {[
              { time: "7:00 AM", icon: Sunrise, title: "Morning Stretch & Meditation", description: "Start the day with gentle stretching, chair yoga, or a peaceful meditation session in the wellness studio.", color: "bg-primary-light text-primary-dark" },
              { time: "8:00 AM", icon: Coffee, title: "Chef-Prepared Breakfast", description: "Enjoy a hearty breakfast in our restaurant-style dining room. Fresh pastries, made-to-order eggs, fruit, and hot coffee.", color: "bg-secondary-light text-secondary-dark" },
              { time: "10:00 AM", icon: Sun, title: "Morning Activities", description: "Watercolor class, book club, garden club, or a lecture from a guest speaker. There is always something to choose from.", color: "bg-accent-light text-warm-brown" },
              { time: "12:00 PM", icon: Coffee, title: "Lunch & Social Time", description: "A delicious lunch followed by time to relax, play cards with friends, visit the library, or enjoy the courtyard gardens.", color: "bg-primary-light text-primary-dark" },
              { time: "2:00 PM", icon: Sun, title: "Afternoon Programs", description: "Fitness class, cooking demonstration, music therapy, or a community outing to a local attraction or restaurant.", color: "bg-secondary-light text-secondary-dark" },
              { time: "5:00 PM", icon: Sunset, title: "Happy Hour & Dinner", description: "Wind down with happy hour refreshments, then enjoy a chef-prepared dinner with friends in a warm, social setting.", color: "bg-accent-light text-warm-brown" },
              { time: "7:00 PM", icon: Moon, title: "Evening Entertainment", description: "Live music performance, movie night in the theater, trivia, or a relaxing evening in the lounge with friends.", color: "bg-primary-light text-primary-dark" },
            ].map((slot, i) => (
              <div key={slot.time} className="flex gap-6 items-start py-6 border-b border-text/8 last:border-b-0">
                <div className={`shrink-0 h-14 w-14 rounded-full ${slot.color} flex items-center justify-center`}>
                  <slot.icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">{slot.time}</span>
                  <h3 className="font-heading text-lg font-bold text-text mt-1 mb-2">{slot.title}</h3>
                  <p className="text-sm text-text/65 leading-relaxed">{slot.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Calendar Preview */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-12">
            Our calendar is always full. Here is a preview of what is coming up.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { date: "Apr 12", title: "Spring Garden Party", category: "Social" },
              { date: "Apr 15", title: "Live Jazz Night", category: "Entertainment" },
              { date: "Apr 18", title: "Watercolor Workshop", category: "Arts & Culture" },
              { date: "Apr 20", title: "Chef's Table: Italian Night", category: "Culinary" },
              { date: "Apr 22", title: "Earth Day Nature Walk", category: "Nature" },
              { date: "Apr 25", title: "Family Movie Night", category: "Entertainment" },
            ].map((event) => (
              <div key={event.title} className="bg-surface rounded-md p-6 border border-text/5 text-left hover:shadow-md transition-shadow">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{event.category}</span>
                <h3 className="font-heading text-lg font-bold text-text mt-1 mb-1">{event.title}</h3>
                <p className="text-sm text-muted">{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <PhotoGrid />

      <CTABanner heading="Come See It for Yourself" subheading="Schedule a tour and experience a day in the life at Golden Oaks. We'd love to show you around." />
    </main>
  );
}
