export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Understanding the Transition to Senior Living",
    slug: "understanding-transition-senior-living",
    excerpt: "Moving to senior living is a significant life change. Here's how families can navigate the emotional and practical aspects of this transition with confidence.",
    date: "2026-03-15",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    category: "Family Guidance",
  },
  {
    title: "5 Questions Every Family Should Ask on a Tour",
    slug: "questions-families-should-ask-tour",
    excerpt: "Touring a senior living community can feel overwhelming. We've compiled the five most important questions to help you make an informed, confident decision.",
    date: "2026-03-08",
    image: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=800&q=80",
    category: "Tips & Advice",
  },
  {
    title: "The Benefits of Social Connection in Senior Living",
    slug: "benefits-social-connection-senior-living",
    excerpt: "Loneliness affects over 40% of older adults. Discover how community living combats isolation and promotes mental, emotional, and physical well-being.",
    date: "2026-02-28",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    category: "Wellness",
  },
  {
    title: "What to Expect from Memory Care",
    slug: "what-to-expect-memory-care",
    excerpt: "A closer look at how specialized memory care programs support residents with Alzheimer's and dementia through structured routines and therapeutic activities.",
    date: "2026-02-20",
    image: "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&q=80",
    category: "Memory Care",
  },
  {
    title: "Farm-to-Table Dining in Senior Living",
    slug: "farm-to-table-dining-senior-living",
    excerpt: "Our executive chef shares how seasonal menus, fresh ingredients, and dietary accommodations create a restaurant-quality dining experience for residents.",
    date: "2026-02-12",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    category: "Dining",
  },
];
