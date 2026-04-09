"use client";

import { useState } from "react";
import { blogPosts } from "@/data/blog-posts";
import { CTABanner } from "@/components/CTABanner";
import { LeafVinePattern } from "@/components/LeafVinePattern";
import { ArrowRight, Mail } from "lucide-react";

export default function BlogPage() {
  const categories = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  const featured = blogPosts[0];
  const remaining = filteredPosts.filter((p) => p.slug !== featured.slug);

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
            Articles &amp; Guides
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Expert advice, helpful guides, and stories from the Golden Oaks community to help you navigate the senior living journey.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="rounded-md overflow-hidden shadow-xl aspect-[16/10]">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover"
                loading="eager"
                width={800}
                height={500}
              />
            </div>
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">{featured.category}</span>
              <h2 className="font-heading text-3xl font-bold text-text tracking-tight mb-4">
                {featured.title}
              </h2>
              <p className="text-text/70 leading-relaxed mb-4">{featured.excerpt}</p>
              <time className="text-sm text-muted block mb-6">
                {new Date(featured.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </time>
              <a
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-primary-dark transition-colors"
              >
                Read Article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-md text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary ${
                  cat === activeCategory
                    ? "bg-primary text-white shadow-md"
                    : "bg-surface text-text/70 hover:bg-primary-light hover:text-primary-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Post Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(remaining.length > 0 ? remaining : filteredPosts).map((post) => (
              <article key={post.slug} className="bg-surface rounded-md overflow-hidden border border-text/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="h-48 bg-white overflow-hidden">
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
                  <div className="flex items-center justify-between">
                    <time className="text-xs text-muted">{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
                    <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                      Read <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="relative bg-surface py-20 lg:py-28 overflow-hidden">
        <LeafVinePattern opacity={0.04} />
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-16 w-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-6">
            <Mail className="h-8 w-8 text-primary-dark" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-text tracking-tight mb-4">
            Subscribe to Updates
          </h2>
          <p className="text-lg text-text/70 max-w-xl mx-auto leading-relaxed mb-8">
            Get the latest articles, community news, and senior living tips delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e: React.FormEvent) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
            />
            <button type="submit" className="bg-primary text-white font-semibold px-6 py-3.5 rounded-md hover:bg-primary-dark transition-colors shrink-0">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <CTABanner heading="Ready to See It in Person?" subheading="Schedule a personal tour and experience the Golden Oaks community firsthand." />
    </main>
  );
}
