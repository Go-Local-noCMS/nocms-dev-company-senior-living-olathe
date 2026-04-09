import { ArrowRight } from "lucide-react";

interface ResourceItem {
  tag: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaHref: string;
}

interface ResourceRowsProps {
  heading?: string;
  resources?: ResourceItem[];
}

const defaultResources: ResourceItem[] = [
  {
    tag: "Free Guide",
    title: "The Family Guide to Senior Living",
    description: "A comprehensive, easy-to-understand guide that walks families through the decision-making process, questions to ask, and how to plan for the next chapter.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    ctaText: "Download Free Guide",
    ctaHref: "/blog",
  },
  {
    tag: "Article",
    title: "Signs It's Time for Assisted Living",
    description: "Wondering if now is the right time? We explore the common signs that indicate your loved one might benefit from professional care and support.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    ctaText: "Read Article",
    ctaHref: "/blog",
  },
  {
    tag: "Article",
    title: "How to Have the Conversation",
    description: "Opening the discussion about senior care can be sensitive. We offer practical tips and compassionate language to make the conversation easier for everyone.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    ctaText: "Read Article",
    ctaHref: "/blog",
  },
];

export function ResourceRows({
  heading = "Helpful Resources for Your Journey",
  resources = defaultResources,
}: ResourceRowsProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-12"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>

        <div className="space-y-0">
          {(resources ?? []).map((resource, i) => (
            <div
              key={resource.title}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12 border-b border-text/10 last:border-b-0 group ${
                i % 2 === 1 ? "md:direction-rtl [&>*]:direction-ltr" : ""
              }`}
              style={i % 2 === 1 ? { direction: "rtl" } : undefined}
            >
              <div className="flex justify-center" style={i % 2 === 1 ? { direction: "ltr" } : undefined}>
                <div className="w-full rounded-md overflow-hidden aspect-[4/3] transition-transform duration-400 group-hover:scale-[1.02]">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                </div>
              </div>
              <div style={i % 2 === 1 ? { direction: "ltr" } : undefined}>
                <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-primary mb-3">
                  {resource.tag}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-text mb-3 text-left">
                  {resource.title}
                </h3>
                <p className="text-text/70 leading-relaxed mb-5">{resource.description}</p>
                <a
                  href={resource.ctaHref}
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-primary-dark transition-colors"
                >
                  {resource.ctaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
