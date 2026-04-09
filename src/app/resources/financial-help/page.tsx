import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { OaksDivider } from "@/components/OaksDivider";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { DollarSign, ShieldCheck, Heart, FileText, ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Financial Help | Golden Oaks Senior Living",
  description: "Understanding senior living costs, insurance options, VA benefits, and financial assistance programs.",
};

export default function FinancialHelpPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Understanding Senior Living Costs
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            We believe financial transparency builds trust. Here is everything you need to know about costs, insurance, benefits, and assistance programs.
          </p>
        </div>
      </section>

      {/* Cost Overview */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Cost Overview by Care Level
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            All pricing is all-inclusive with no hidden fees. Rates vary based on apartment size and individual care needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Independent Living", price: "From $3,200/mo", includes: ["Spacious apartment", "3 daily meals", "All utilities", "200+ activities", "Housekeeping", "Transportation"], color: "border-primary", accent: "text-primary-dark" },
              { name: "Assisted Living", price: "From $4,500/mo", includes: ["Private room", "3 daily meals", "Medication management", "24/7 nursing", "Personal care", "Therapy access"], color: "border-secondary", accent: "text-secondary-dark" },
              { name: "Memory Care", price: "From $5,800/mo", includes: ["Secure suite", "3 daily meals", "Specialized staff", "Therapeutic programs", "Behavioral support", "Family groups"], color: "border-accent", accent: "text-warm-brown" },
            ].map((tier) => (
              <div key={tier.name} className={`bg-surface rounded-md p-8 border-2 ${tier.color} shadow-sm`}>
                <h3 className="font-heading text-xl font-bold text-text mb-2">{tier.name}</h3>
                <p className={`text-2xl font-bold mb-6 ${tier.accent}`}>{tier.price}</p>
                <ul className="space-y-2">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-text/70">
                      <Check className="h-4 w-4 text-primary shrink-0" strokeWidth={3} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OaksDivider />

      {/* Insurance / Medicare / Medicaid */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-12">
            Insurance & Government Programs
          </h2>

          <div className="space-y-8">
            {[
              { icon: ShieldCheck, title: "Long-Term Care Insurance", description: "If you or your loved one has a long-term care insurance policy, it may cover a significant portion of assisted living or memory care costs. Our team can help you understand your policy benefits, file claims, and maximize your coverage. We work with all major carriers." },
              { icon: FileText, title: "Medicare & Medicaid", description: "Medicare does not typically cover long-term residential care, but it may cover short-term rehabilitation stays and certain medical services. Medicaid (Medi-Cal in California) may help cover costs for qualifying individuals. Eligibility varies by state and income level. Our financial advisors can help determine if you qualify." },
              { icon: Heart, title: "VA Aid & Attendance Benefits", description: "Veterans and surviving spouses may qualify for the VA Aid & Attendance pension benefit, which can provide up to $2,431/month for a single veteran or $1,564/month for a surviving spouse. This benefit can be used to help offset the cost of assisted living or memory care. We have experience helping families navigate the application process." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-md p-8 border border-text/5 shadow-sm">
                <div className="flex items-start gap-5">
                  <div className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                    <item.icon className="h-6 w-6 text-primary-dark" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-text mb-3">{item.title}</h3>
                    <p className="text-text/70 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Assistance Programs */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Additional Financial Assistance
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            There are many ways to make senior living affordable. Here are some options our financial team can help you explore.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Bridge Loans", description: "Short-term financing to cover costs while waiting for a home to sell or insurance benefits to begin." },
              { title: "Life Insurance Conversion", description: "Some life insurance policies can be converted to pay for long-term care through life settlements or accelerated benefits." },
              { title: "Reverse Mortgage", description: "Homeowners 62+ may use a reverse mortgage to access home equity to fund senior living costs." },
              { title: "State Programs", description: "California's Home and Community-Based Services (HCBS) waiver and other state programs may provide financial assistance." },
              { title: "Non-Profit Assistance", description: "Organizations like the Alzheimer's Association and Area Agency on Aging offer grants and resources for families." },
              { title: "Tax Deductions", description: "Some senior living expenses may qualify as medical deductions on your federal tax return. Consult your tax advisor." },
            ].map((program) => (
              <div key={program.title} className="bg-surface rounded-md p-6 border border-text/5">
                <h3 className="font-heading text-lg font-bold text-text mb-2">{program.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Quote CTA */}
      <section className="bg-secondary py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <DollarSign className="h-12 w-12 text-white/80 mx-auto mb-6" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Get Your Personalized Quote
          </h2>
          <p className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Every family&apos;s situation is unique. Our financial team will work with you to understand your needs, explore all available resources, and create a personalized pricing plan with no obligation.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-secondary font-semibold px-8 py-4 rounded-md text-lg hover:bg-sand transition-colors shadow-lg"
          >
            Request Personalized Pricing
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
