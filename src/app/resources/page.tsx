import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { blogPosts } from "@/data/blog-posts";
import { Download, ArrowRight, Mail, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | Golden Oaks Senior Living",
  description: "Helpful resources, guides, and expert advice for families navigating senior living decisions.",
};

export default function ResourcesPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-primary-dark py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Helpful Resources for Your Journey
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Navigating senior living decisions can feel overwhelming. We have gathered our best guides, articles, and tools to help you feel confident and informed.
          </p>
        </div>
      </section>

      {/* Featured Resource — Lead Magnet */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary via-primary to-primary-dark rounded-md overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-12 lg:p-16 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 bg-white/15 text-white/90 font-semibold text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full mb-6 w-fit">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Free Download
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                  The Family Guide to Senior Living
                </h2>
                <p className="text-lg text-white/80 leading-relaxed mb-8">
                  A comprehensive, easy-to-understand guide that walks families through the decision-making process, questions to ask during tours, financial planning tips, and how to prepare for the next chapter.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="/blog"
                    className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-md text-lg hover:bg-accent/90 transition-colors shadow-lg"
                  >
                    Download Free Guide
                    <Download className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80"
                  alt="The Family Guide to Senior Living"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Cards Grid */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-4">
            Articles & Guides
          </h2>
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            Expert advice and practical guidance from our team.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="bg-white rounded-md overflow-hidden border border-text/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="h-48 bg-surface overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={400}
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{post.category}</span>
                  <h3 className="font-heading text-lg font-bold text-text mt-2 mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-text/65 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm">
                    Read More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-md text-base hover:bg-primary-dark transition-colors"
            >
              View All Articles
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text text-center tracking-tight mb-12">
            More Helpful Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Financial Help Guide", description: "Understanding costs, insurance, VA benefits, and financial assistance programs for senior living.", href: "/resources/financial-help" },
              { icon: BookOpen, title: "Frequently Asked Questions", description: "Answers to the most common questions families ask about senior living at Golden Oaks.", href: "/faq" },
              { icon: BookOpen, title: "Living Options Comparison", description: "Compare Independent Living, Assisted Living, and Memory Care side by side.", href: "/living-options" },
            ].map((resource) => (
              <a key={resource.title} href={resource.href} className="group bg-surface rounded-md p-8 border border-text/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 block">
                <resource.icon className="h-8 w-8 text-primary mb-4" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-text mb-2 group-hover:text-primary transition-colors">{resource.title}</h3>
                <p className="text-sm text-text/65 leading-relaxed mb-4">{resource.description}</p>
                <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                  Read More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-16 w-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-6">
            <Mail className="h-8 w-8 text-primary-dark" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-text tracking-tight mb-4">
            Stay Informed
          </h2>
          <p className="text-lg text-text/70 max-w-xl mx-auto leading-relaxed mb-8">
            Get helpful articles, community updates, and senior living tips delivered to your inbox. No spam, just useful information.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e: React.FormEvent) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
            />
            <button
              type="submit"
              className="bg-primary text-white font-semibold px-6 py-3.5 rounded-md hover:bg-primary-dark transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
