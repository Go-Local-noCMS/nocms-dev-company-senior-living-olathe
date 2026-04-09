"use client";

import { useState, useCallback } from "react";
import { CrisisBand } from "@/components/CrisisBand";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { Phone, Mail, MapPin, Clock, ArrowRight, Send } from "lucide-react";

export default function ContactPage() {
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
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Whether you have a question, want to schedule a tour, or just need someone to talk to about your options &mdash; we are here and happy to help.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-primary-light rounded-md p-12 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                    <Send className="h-8 w-8 text-white" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-text mb-4">Message Sent!</h2>
                  <p className="text-text/70 leading-relaxed max-w-md mx-auto">
                    Thank you for reaching out. A member of our team will get back to you within 24 hours. In the meantime, feel free to call us directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="font-heading text-2xl font-bold text-text mb-2">Send Us a Message</h2>
                  <p className="text-text/70 mb-6">Fill out the form below and our team will respond within one business day.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-text/80 mb-1.5">Your Name *</label>
                      <input type="text" id="contact-name" required placeholder="First and last name" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-text/80 mb-1.5">Email Address *</label>
                      <input type="email" id="contact-email" required placeholder="you@example.com" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-text/80 mb-1.5">Phone Number</label>
                    <input type="tel" id="contact-phone" placeholder="(555) 000-0000" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body" />
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-sm font-semibold text-text/80 mb-1.5">I&apos;m Interested In</label>
                    <select id="contact-interest" className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body">
                      <option value="">Select an option...</option>
                      <option value="independent">Independent Living</option>
                      <option value="assisted">Assisted Living</option>
                      <option value="memory">Memory Care</option>
                      <option value="respite">Respite / Short-Term Care</option>
                      <option value="tour">Scheduling a Tour</option>
                      <option value="pricing">Pricing Information</option>
                      <option value="general">General Question</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-text/80 mb-1.5">Message *</label>
                    <textarea id="contact-message" required rows={5} placeholder="Tell us how we can help..." className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body resize-y" />
                  </div>

                  <button type="submit" className="w-full sm:w-auto bg-primary text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/20">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-heading text-lg font-bold text-text mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-text text-sm">Address</p>
                      <p className="text-text/65 text-sm">4250 Parkside Drive<br />Oakville, CA 94501</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-text text-sm">Phone</p>
                      <a href="tel:5551234567" className="text-primary text-sm hover:text-primary-dark transition-colors">(555) 123-4567</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-text text-sm">Email</p>
                      <a href="mailto:hello@goldenoaks.com" className="text-primary text-sm hover:text-primary-dark transition-colors">hello@goldenoaks.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-text text-sm">Hours</p>
                      <p className="text-text/65 text-sm">Mon&ndash;Fri: 9am&ndash;5pm<br />Sat&ndash;Sun: 10am&ndash;4pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-surface rounded-md border border-text/10 h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-10 w-10 text-primary/20 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm text-muted">Interactive map</p>
                  <p className="text-xs text-muted">4250 Parkside Drive, Oakville, CA</p>
                </div>
              </div>

              {/* Schedule Tour Link */}
              <div className="bg-secondary-light rounded-md p-6 border border-secondary/10">
                <h3 className="font-heading text-lg font-bold text-text mb-2">Prefer to Schedule a Tour?</h3>
                <p className="text-sm text-text/70 mb-4">
                  Visit our dedicated tour scheduling page for a more detailed form and information about what to expect.
                </p>
                <a
                  href="/schedule-tour"
                  className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-5 py-2.5 rounded-md text-sm hover:bg-secondary-dark transition-colors"
                >
                  Schedule a Tour
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CrisisBand />
    </main>
  );
}
