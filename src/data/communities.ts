export interface Community {
  name: string;
  location: string;
  image?: string;
  careTypes: string[];
  rating?: number;
  reviewCount?: number;
  startingPrice?: string;
  href: string;
}

export const communities: Community[] = [
  {
    name: "Golden Oaks at Parkside",
    location: "Oakville, CA",
    careTypes: ["Independent Living", "Assisted Living", "Memory Care"],
    rating: 4.9,
    reviewCount: 134,
    startingPrice: "$3,200",
    href: "/contact",
  },
  {
    name: "Golden Oaks at Cedar Valley",
    location: "Cedar Valley, OR",
    careTypes: ["Independent Living", "Assisted Living"],
    rating: 4.8,
    reviewCount: 97,
    startingPrice: "$2,900",
    href: "/contact",
  },
  {
    name: "Golden Oaks at Willow Creek",
    location: "Willow Creek, WA",
    careTypes: ["Assisted Living", "Memory Care"],
    rating: 4.9,
    reviewCount: 162,
    startingPrice: "$3,600",
    href: "/contact",
  },
  {
    name: "Golden Oaks at Magnolia Springs",
    location: "Magnolia Springs, TX",
    careTypes: ["Independent Living", "Assisted Living", "Memory Care"],
    rating: 4.7,
    reviewCount: 81,
    startingPrice: "$2,700",
    href: "/contact",
  },
  {
    name: "Golden Oaks at Copper Ridge",
    location: "Copper Ridge, AZ",
    careTypes: ["Independent Living"],
    rating: 4.8,
    reviewCount: 103,
    startingPrice: "$2,500",
    href: "/contact",
  },
  {
    name: "Golden Oaks at Pine Hollow",
    location: "Pine Hollow, CO",
    careTypes: ["Assisted Living", "Memory Care"],
    rating: 4.9,
    reviewCount: 119,
    startingPrice: "$3,100",
    href: "/contact",
  },
];
