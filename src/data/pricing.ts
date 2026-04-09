export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  featured?: boolean;
  ctaText: string;
  ctaHref: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Independent Living",
    price: "$3,200",
    period: "/month",
    features: [
      "Spacious 1 & 2-bedroom apartments",
      "Utilities included (electricity, water, internet)",
      "Maintenance-free living",
      "Access to fitness center and programs",
      "Chef-prepared meals three times daily",
      "Scheduled transportation",
    ],
    ctaText: "Request Detailed Pricing",
    ctaHref: "/contact",
  },
  {
    name: "Assisted Living",
    price: "$4,500",
    period: "/month",
    features: [
      "Private room with personal care plan",
      "Medication management & monitoring",
      "Assistance with ADLs (bathing, dressing)",
      "Three nutritious meals daily",
      "24/7 licensed nursing staff",
      "Physical and occupational therapy access",
    ],
    featured: true,
    ctaText: "Request Detailed Pricing",
    ctaHref: "/contact",
  },
  {
    name: "Memory Care",
    price: "$5,800",
    period: "/month",
    features: [
      "Specialized dementia care environment",
      "Trained memory care staff (enhanced ratio)",
      "Secure, therapeutic activity program",
      "Behavioral health support & monitoring",
      "Family support groups and education",
      "Personalized life history approach",
    ],
    ctaText: "Request Detailed Pricing",
    ctaHref: "/contact",
  },
];
