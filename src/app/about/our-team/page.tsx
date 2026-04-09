import type { Metadata } from "next";
import { TeamGrid } from "@/components/TeamGrid";
import { CTABanner } from "@/components/CTABanner";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { OaksDivider } from "@/components/OaksDivider";
import { teamMembers } from "@/data/team";
import { ShieldCheck, GraduationCap, Award, Heart, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team | Golden Oaks Senior Living",
  description: "Meet the compassionate caregivers, nurses, and staff who make Golden Oaks feel like family.",
};

export default function OurTeamPage() {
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
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-sand mb-4">Our People</span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            The Heart of Golden Oaks
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Behind every warm smile, every thoughtful gesture, and every moment of exceptional care is a dedicated team member who chose this work because they genuinely care.
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <TeamGrid
        heading="Leadership Team"
        subheading="Experienced professionals who set the standard for compassionate, high-quality senior care."
        members={teamMembers}
      />

      <OaksDivider />

      {/* Department Breakdowns */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Our Departments
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            Every department works together to create an experience that feels less like a facility and more like home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Nursing & Clinical Care", count: "30+", description: "Licensed nurses, CNAs, and caregivers providing 24/7 compassionate clinical support with industry-leading staff ratios.", color: "bg-secondary" },
              { title: "Memory Care Specialists", count: "12+", description: "Certified dementia practitioners trained in person-centered care, behavioral support, and evidence-based therapeutic programs.", color: "bg-accent" },
              { title: "Activities & Life Enrichment", count: "8+", description: "Certified therapeutic recreation specialists who design 200+ monthly activities spanning fitness, arts, social, and educational programs.", color: "bg-primary" },
              { title: "Culinary Team", count: "10+", description: "Chef-led kitchen team preparing farm-to-table meals three times daily with full dietary accommodations and seasonal menus.", color: "bg-warm-brown" },
              { title: "Housekeeping & Maintenance", count: "15+", description: "Dedicated team ensuring spotless living spaces, beautiful grounds, and safe, well-maintained facilities every single day.", color: "bg-primary-dark" },
              { title: "Administration & Family Relations", count: "6+", description: "Friendly faces who coordinate tours, admissions, family communication, and ensure every interaction is warm and informative.", color: "bg-secondary-dark" },
            ].map((dept) => (
              <div key={dept.title} className="bg-surface rounded-md p-8 border border-text/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className={`h-12 w-12 rounded-full ${dept.color} flex items-center justify-center mb-5`}>
                  <span className="font-heading text-lg font-bold text-white">{dept.count}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-text mb-3">{dept.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.05} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-16">
            Credentials & Certifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "State Licensed", description: "Fully licensed by the California Department of Health and all applicable state regulatory bodies." },
              { icon: Award, title: "CARF Accredited", description: "Earned continuing accreditation from the Commission on Accreditation of Rehabilitation Facilities." },
              { icon: GraduationCap, title: "Ongoing Training", description: "All staff complete 40+ hours of annual continuing education in senior care best practices." },
              { icon: Heart, title: "Dementia Certified", description: "Memory care team holds Certified Dementia Practitioner (CDP) credentials from NCCDP." },
            ].map((cred) => (
              <div key={cred.title} className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <cred.icon className="h-8 w-8 text-primary-dark" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-text mb-2">{cred.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{cred.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="bg-secondary py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
            We are always looking for compassionate, dedicated professionals who share our mission. If you believe in making a difference in the lives of seniors and their families, we would love to hear from you.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-secondary font-semibold px-8 py-4 rounded-md text-lg hover:bg-sand transition-colors shadow-lg"
          >
            View Open Positions
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
