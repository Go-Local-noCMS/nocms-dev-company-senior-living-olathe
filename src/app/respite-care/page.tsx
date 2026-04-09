import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Heart, Utensils, Calendar, ShieldCheck, Home, ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Respite Care | Golden Oaks Senior Living",
  description: "Short-term respite stays at Golden Oaks give caregivers a well-deserved break while your loved one enjoys expert care.",
};

export default function RespiteCarePage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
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
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-sand mb-4">Short-Term Stays</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Give Yourself a Break
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Caring for a loved one is one of the most selfless things you can do &mdash; but you deserve rest, too. Our respite care program provides expert, temporary care so you can recharge knowing your loved one is in wonderful hands.
          </p>
        </div>
      </section>

      {/* What Is Respite Care */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-6">
                What Is Respite Care?
              </h2>
              <p className="text-text/70 leading-relaxed mb-4">
                Respite care is a short-term stay &mdash; from a few days to a few weeks &mdash; that gives family caregivers a chance to rest, travel, recover from illness, or simply take a well-deserved break.
              </p>
              <p className="text-text/70 leading-relaxed mb-6">
                During their stay, your loved one enjoys the full Golden Oaks experience: chef-prepared meals, engaging activities, compassionate care, and a warm community atmosphere. Many respite guests tell us it feels like a vacation.
              </p>
              <div className="bg-secondary-light rounded-md p-6 border border-secondary/10">
                <h3 className="font-heading text-lg font-bold text-text mb-2">Who Is Respite Care For?</h3>
                <ul className="space-y-2 text-sm text-text/70">
                  <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">&bull;</span> Caregivers who need time to rest, travel, or manage personal matters</li>
                  <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">&bull;</span> Seniors recovering from a hospital stay who need transitional care</li>
                  <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">&bull;</span> Families exploring senior living before committing long-term</li>
                  <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">&bull;</span> Seniors who want a social experience during a caregiver&apos;s absence</li>
                </ul>
              </div>
            </div>
            <div className="rounded-md overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1559234938-b60fff04894d?w=800&q=80"
                alt="Comfortable respite care suite at Golden Oaks"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            What&apos;s Included in Every Stay
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Respite guests receive the same exceptional care and amenities as our full-time residents.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Home, title: "Furnished Private Room", description: "A comfortable, fully furnished private room with linens, towels, and all the comforts of home." },
              { icon: Utensils, title: "Three Daily Meals", description: "Chef-prepared breakfast, lunch, and dinner with dietary accommodations and between-meal snacks." },
              { icon: Calendar, title: "Full Activity Access", description: "Participation in all community activities, events, fitness classes, and social programs." },
              { icon: Heart, title: "Personal Care Support", description: "Assistance with daily activities, medication management, and health monitoring as needed." },
              { icon: ShieldCheck, title: "24/7 Nursing Staff", description: "Licensed nurses and caregivers on-site around the clock for safety and peace of mind." },
              { icon: Calendar, title: "Flexible Duration", description: "Stays from 3 days to 30 days, with the option to extend. We work around your schedule." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-md p-8 border border-text/5 hover:shadow-lg transition-shadow">
                <div className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center mb-5">
                  <item.icon className="h-6 w-6 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-text mb-3">{item.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Duration & Pricing */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text tracking-tight mb-4">
            Flexible Stays, Transparent Pricing
          </h2>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed mb-12">
            Respite care is available on a daily basis with a minimum 3-day stay. Rates vary by care level and are all-inclusive.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { duration: "3-7 Days", price: "From $250/day", label: "Short break" },
              { duration: "1-2 Weeks", price: "From $225/day", label: "Extended rest" },
              { duration: "2-4 Weeks", price: "From $200/day", label: "Recovery stay" },
            ].map((tier) => (
              <div key={tier.duration} className="bg-surface rounded-md p-8 border border-text/5">
                <h3 className="font-heading text-xl font-bold text-text mb-2">{tier.duration}</h3>
                <p className="text-2xl font-bold text-primary-dark mb-1">{tier.price}</p>
                <p className="text-sm text-muted">{tier.label}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted italic mt-8">
            Pricing varies based on care level needed. Contact us for a personalized quote.
          </p>
        </div>
      </section>

      <CTABanner heading="Ready to Schedule a Respite Stay?" subheading="Give us a call or fill out our contact form. We can often accommodate respite stays with as little as 48 hours' notice." />
    </main>
  );
}
