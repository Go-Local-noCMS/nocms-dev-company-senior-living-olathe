export interface Activity {
  name: string;
  category: string;
  image?: string;
  description: string;
}

export const activities: Activity[] = [
  {
    name: "Morning Yoga & Stretching",
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
    description: "Gentle, chair-adapted yoga sessions to improve flexibility, balance, and mindfulness.",
  },
  {
    name: "Watercolor Workshop",
    category: "Arts & Culture",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",
    description: "Guided painting class with professional instruction for all skill levels.",
  },
  {
    name: "Garden Club",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80",
    description: "Seasonal planting, herb gardening, and time in our therapeutic courtyard gardens.",
  },
  {
    name: "Book Club",
    category: "Social",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80",
    description: "Weekly book discussions covering fiction, memoir, and current events.",
  },
  {
    name: "Live Music & Happy Hour",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=80",
    description: "Friday evening performances with local musicians and complimentary refreshments.",
  },
  {
    name: "Cooking Demonstrations",
    category: "Culinary",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    description: "Our chef shares recipes, techniques, and seasonal ingredients with hands-on participation.",
  },
];
