export interface CareType {
  slug: string;
  name: string;
  tag: string;
  description: string;
  features: string[];
  price: string;
  href: string;
  image: string;
  accentColor: "primary" | "secondary" | "accent";
}

export const careTypes: CareType[] = [
  {
    slug: "independent-living",
    name: "Independent Living",
    tag: "Active Lifestyle",
    description: "Spacious apartments, vibrant social life, fitness programs, and the freedom to enjoy every day on your terms.",
    features: [
      "Spacious 1 & 2-bedroom apartments",
      "Chef-prepared dining three times daily",
      "Fitness center, pool, and wellness programs",
      "200+ monthly activities and social events",
      "Scheduled transportation",
      "Housekeeping and maintenance included",
    ],
    price: "From $3,200/month",
    href: "/independent-living",
    image: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=800&q=80",
    accentColor: "primary",
  },
  {
    slug: "assisted-living",
    name: "Assisted Living",
    tag: "Personalized Support",
    description: "Compassionate daily support, medication management, and health monitoring — all while honoring independence and dignity.",
    features: [
      "Private rooms with personal care plans",
      "24/7 licensed nursing staff",
      "Medication management and monitoring",
      "Assistance with ADLs (bathing, dressing, mobility)",
      "Three nutritious meals plus snacks daily",
      "Physical, occupational, and speech therapy",
    ],
    price: "From $4,500/month",
    href: "/assisted-living",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    accentColor: "secondary",
  },
  {
    slug: "memory-care",
    name: "Memory Care",
    tag: "Specialized Care",
    description: "Expert dementia care in a secure, nurturing environment with structured activities and person-centered approaches.",
    features: [
      "Secure, purpose-designed environment",
      "Trained memory care specialists (enhanced ratio)",
      "Evidence-based therapeutic activity program",
      "Behavioral health support and monitoring",
      "Family support groups and education",
      "Personalized care and life history approach",
    ],
    price: "From $5,800/month",
    href: "/memory-care",
    image: "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&q=80",
    accentColor: "accent",
  },
];
