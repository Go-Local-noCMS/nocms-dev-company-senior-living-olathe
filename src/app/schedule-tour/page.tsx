"use client";

import { useState, useCallback } from "react";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { CTABanner } from "@/components/CTABanner";
import { Camera, Users, Utensils, MessageCircle, Check, ArrowRight, Send, ChevronDown } from "lucide-react";

export default function ScheduleTourPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  }, []);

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
            See Golden Oaks for Yourself
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            There is no substitute for walking the grounds, meeting the staff, and feeling the warmth of our community in person. Tours are available 7 days a week with no commitment required.
          </p>
        </div>
      </section>

      {/* Form + What to Expect */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Tour Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-primary-light rounded-md p-12 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                    <Send className="h-8 w-8 text-white" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-text mb-4">Tour Request Submitted!</h2>
                  <p className="text-text/70 leading-relaxed max-w-md mx-auto">
                    Thank you for your interest in Golden Oaks. Our admissions team will confirm your tour time within 24 hours. We look forward to meeting you!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="font-heading text-2xl font-bold text-text mb-2">Schedule Your Tour</h2>
                  <p className="text-text/70 mb-6">Fill out the form below and we will confirm your visit within 24 hours.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="tour-name" className="block text-sm font-semibold text-text/80 mb-1.5">Your Name *</label>
                      <input type="text" id="tour-name" required placeholder="First and last name" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                    </div>
                    <div>
                      <label htmlFor="tour-phone" className="block text-sm font-semibold text-text/80 mb-1.5">Phone Number *</label>
                      <input type="tel" id="tour-phone" required placeholder="(555) 000-0000" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="tour-email" className="block text-sm font-semibold text-text/80 mb-1.5">Email Address *</label>
                    <input type="email" id="tour-email" required placeholder="you@example.com" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="tour-date" className="block text-sm font-semibold text-text/80 mb-1.5">Preferred Date *</label>
                      <input type="date" id="tour-date" required className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                    </div>
                    <div>
                      <label htmlFor="tour-time" className="block text-sm font-semibold text-text/80 mb-1.5">Preferred Time</label>
                      <select id="tour-time" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body">
                        <option value="">Select a time...</option>
                        <option value="morning">Morning (9am-12pm)</option>
                        <option value="afternoon">Afternoon (12pm-3pm)</option>
                        <option value="evening">Late Afternoon (3pm-5pm)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="tour-interest" className="block text-sm font-semibold text-text/80 mb-1.5">Care Level of Interest</label>
                    <select id="tour-interest" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body">
                      <option value="">Select an option...</option>
                      <option value="independent">Independent Living</option>
                      <option value="assisted">Assisted Living</option>
                      <option value="memory">Memory Care</option>
                      <option value="respite">Respite / Short-Term Care</option>
                      <option value="unsure">Not Sure Yet</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="tour-relationship" className="block text-sm font-semibold text-text/80 mb-1.5">Your Relationship</label>
                    <select id="tour-relationship" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body">
                      <option value="">Select...</option>
                      <option value="self">Touring for Myself</option>
                      <option value="spouse">Spouse/Partner</option>
                      <option value="child">Adult Child</option>
                      <option value="grandchild">Grandchild</option>
                      <option value="professional">Healthcare Professional</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="tour-questions" className="block text-sm font-semibold text-text/80 mb-1.5">Questions or Special Requests</label>
                    <textarea id="tour-questions" rows={3} placeholder="Anything you'd like us to know or prepare for your visit..." className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body resize-y" />
                  </div>

                  <button type="submit" className="w-full sm:w-auto bg-secondary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-secondary-dark hover:-translate-y-0.5 transition-all shadow-lg shadow-secondary/20">
                    Request My Tour
                  </button>

                  <p className="text-xs text-muted">
                    No commitment required. We will confirm your tour time within 24 hours.
                  </p>
                </form>
              )}
            </div>

            {/* What to Expect */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-text mb-6">What to Expect on Your Tour</h3>
                <div className="space-y-6">
                  {[
                    { icon: Camera, title: "Community Walkthrough", description: "Explore our apartments, common areas, gardens, dining room, fitness center, and other amenities at your own pace." },
                    { icon: Users, title: "Meet the Team", description: "Sit down with our admissions team and any department heads you would like to speak with, including nursing or dining." },
                    { icon: Utensils, title: "Stay for a Meal", description: "We invite you to join us for lunch so you can experience our chef-prepared dining firsthand. On us." },
                    { icon: MessageCircle, title: "Q&A Session", description: "Ask anything — about care, costs, activities, staffing, or any concern you have. We believe in full transparency." },
                  ].map((step, i) => (
                    <div key={step.title} className="flex gap-4 items-start">
                      <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                        <step.icon className="h-5 w-5 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-text text-sm mb-1">{step.title}</h4>
                        <p className="text-sm text-text/65 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tour Photo */}
              <div className="rounded-md overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Family touring Golden Oaks"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  width={800}
                  height={533}
                />
              </div>

              {/* Tour FAQ */}
              <div className="bg-surface rounded-md p-6 border border-text/5">
                <h3 className="font-heading text-lg font-bold text-text mb-4">Tour FAQ</h3>
                <div className="space-y-4">
                  {[
                    { q: "How long does a tour take?", a: "Typically 60-90 minutes, depending on how many questions you have. There is no rush." },
                    { q: "Can I bring family members?", a: "Absolutely. We encourage bringing anyone who is part of the decision-making process." },
                    { q: "Is there any commitment?", a: "None at all. Tours are completely no-pressure. We are here to help, not to sell." },
                    { q: "Do you offer virtual tours?", a: "Yes. If you cannot visit in person, we offer guided video tours via Zoom or FaceTime." },
                  ].map((faq) => (
                    <div key={faq.q}>
                      <p className="text-sm font-semibold text-text mb-1">{faq.q}</p>
                      <p className="text-sm text-text/65 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner heading="Can't Wait? Call Us Now" subheading="Our admissions team is available Monday through Sunday to answer questions and schedule tours." />
    </main>
  );
}
