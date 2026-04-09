export interface Resource {
  title: string;
  type: "guide" | "article" | "video";
  description: string;
  image: string;
  ctaText: string;
  ctaHref: string;
}

export const resources: Resource[] = [
  {
    title: "The Family Guide to Senior Living",
    type: "guide",
    description: "A comprehensive, easy-to-understand guide that walks families through the decision-making process, questions to ask, and how to plan for the next chapter.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    ctaText: "Download Free Guide",
    ctaHref: "/blog",
  },
  {
    title: "Signs It's Time for Assisted Living",
    type: "article",
    description: "Wondering if now is the right time? We explore the common signs that indicate your loved one might benefit from professional care and support.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    ctaText: "Read Article",
    ctaHref: "/blog",
  },
  {
    title: "How to Have the Conversation",
    type: "article",
    description: "Opening the discussion about senior care can be sensitive. We offer practical tips and compassionate language to make the conversation easier for everyone.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    ctaText: "Read Article",
    ctaHref: "/blog",
  },
];
