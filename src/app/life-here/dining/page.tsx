import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Utensils, Leaf, Heart, Users, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Dining | Golden Oaks Senior Living",
  description: "Chef-prepared, farm-to-table dining with seasonal menus and full dietary accommodations at Golden Oaks.",
};

export default function DiningPage() {
  const weeklyMenu = [
    { day: "Monday", lunch: "Grilled Salmon with Dill Sauce, Roasted Vegetables", dinner: "Herb-Crusted Chicken, Garlic Mashed Potatoes" },
    { day: "Tuesday", lunch: "Mediterranean Grain Bowl, House Salad", dinner: "Beef Tenderloin Tips, Wild Rice Pilaf" },
    { day: "Wednesday", lunch: "Chicken Caesar Wrap, Tomato Bisque", dinner: "Pan-Seared Trout, Seasonal Vegetables" },
    { day: "Thursday", lunch: "Southwest Black Bean Bowl, Cornbread", dinner: "Pork Tenderloin, Roasted Sweet Potatoes" },
    { day: "Friday", lunch: "Shrimp Scampi, Garlic Bread", dinner: "Prime Rib, Baked Potato, Green Beans" },
    { day: "Saturday", lunch: "Chef's Choice Brunch", dinner: "Italian Night: Pasta Bar & Tiramisu" },
    { day: "Sunday", lunch: "Sunday Roast with Fixings", dinner: "Comfort Classics: Meatloaf & Mac & Cheese" },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-warm-brown py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-sand mb-4">Farm to Table</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Dining at Golden Oaks
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Restaurant-quality, chef-prepared meals three times daily. Seasonal menus, fresh ingredients, and a dining experience that brings people together.
          </p>
        </div>
      </section>

      {/* Chef-Prepared Meals */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Chef-prepared dining at Golden Oaks"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-secondary mb-3">Our Culinary Philosophy</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                Meals Worth Looking Forward To
              </h2>
              <p className="text-text/70 leading-relaxed mb-4">
                Under the direction of Executive Chef Michael Chen, our culinary team prepares restaurant-quality meals using fresh, seasonal, locally-sourced ingredients. Every dish is crafted with both nutrition and flavor in mind.
              </p>
              <p className="text-text/70 leading-relaxed mb-6">
                Chef Chen brings 15 years of fine dining experience and a passion for making nutritious food genuinely delicious. He rotates menus seasonally, introduces themed dinner nights, and welcomes resident feedback to keep meals exciting.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Utensils, label: "3 Meals Daily" },
                  { icon: Leaf, label: "Locally Sourced" },
                  { icon: Heart, label: "All Diets Welcome" },
                  { icon: Users, label: "Social Dining" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-surface rounded-md p-3">
                    <item.icon className="h-5 w-5 text-primary shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span className="text-sm font-medium text-text/80">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* Sample Weekly Menu */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Sample Weekly Menu
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            Menus rotate seasonally. Here is a sample of what a typical week looks like.
          </p>

          <div className="bg-white rounded-md border border-text/10 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-warm-brown text-white">
                    <th className="px-6 py-4 font-heading text-sm font-semibold">Day</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold">Lunch</th>
                    <th className="px-6 py-4 font-heading text-sm font-semibold">Dinner</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyMenu.map((row, i) => (
                    <tr key={row.day} className={`border-b border-text/5 ${i % 2 === 0 ? "bg-white" : "bg-surface/50"}`}>
                      <td className="px-6 py-4 text-sm font-semibold text-text">{row.day}</td>
                      <td className="px-6 py-4 text-sm text-text/70">{row.lunch}</td>
                      <td className="px-6 py-4 text-sm text-text/70">{row.dinner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-sm text-muted text-center mt-4 italic">
            Breakfast is served daily with made-to-order options. A bistro is open throughout the day for snacks and beverages.
          </p>
        </div>
      </section>

      {/* Dietary Accommodations */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Dietary Accommodations
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            Our kitchen accommodates all dietary needs with care and creativity. No one should have to choose between health and flavor.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Vegetarian", "Vegan", "Gluten-Free", "Diabetic-Friendly",
              "Heart-Healthy", "Low-Sodium", "Kosher", "Halal",
              "Soft / Pureed", "Renal Diet", "Texture-Modified", "Allergy-Specific",
            ].map((diet) => (
              <div key={diet} className="flex items-center gap-3 bg-surface rounded-md px-4 py-3">
                <div className="h-5 w-5 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden="true" />
                </div>
                <span className="text-sm text-text/80">{diet}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Dining & Private Dining */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-md p-8 border border-text/5">
              <h3 className="font-heading text-xl font-bold text-text mb-4">Social Dining Atmosphere</h3>
              <p className="text-text/70 leading-relaxed mb-4">
                Our restaurant-style dining room is designed to foster conversation and connection. Residents dine with friends at their preferred table, choose from daily menu options, and enjoy a warm, unhurried atmosphere.
              </p>
              <p className="text-text/70 leading-relaxed">
                Themed dinner nights, holiday feasts, and wine-and-cheese socials add variety and celebration to the dining experience.
              </p>
            </div>
            <div className="bg-white rounded-md p-8 border border-text/5">
              <h3 className="font-heading text-xl font-bold text-text mb-4">Private Dining Room</h3>
              <p className="text-text/70 leading-relaxed mb-4">
                Celebrating a birthday, anniversary, or family gathering? Our private dining room is available for residents and their families at no extra charge.
              </p>
              <p className="text-text/70 leading-relaxed">
                Our team will work with you to plan the menu, set the table, and create a memorable experience for your celebration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner heading="Join Us for a Meal" subheading="The best way to experience our dining is to taste it yourself. Schedule a tour and stay for lunch — on us." />
    </main>
  );
}
