export interface Testimonial {
  quote: string;
  author: string;
  relationship: string;
  photo?: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote: "My mother has blossomed at Golden Oaks. The staff treats her like family, not just a resident. She's made genuine friendships and stays engaged with activities she loves.",
    author: "Margaret Chen",
    relationship: "Daughter of a resident",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
  },
  {
    quote: "Dad moved into Independent Living last year, and it's been transformative. He's exercising regularly, joined the book club, and tells me he feels like a teenager again.",
    author: "James Rodriguez",
    relationship: "Son of a resident",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
  },
  {
    quote: "The Memory Care team showed us extraordinary patience and compassion with my grandmother. They explained everything and involved us in every care decision along the way.",
    author: "Sarah Williams",
    relationship: "Granddaughter",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
  },
  {
    quote: "We toured five communities before finding Golden Oaks. The transparency, the warmth of the staff, and the quality of the dining program set them apart immediately. Mom loves it here.",
    author: "Linda Patel",
    relationship: "Daughter of a resident",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
  },
  {
    quote: "The Assisted Living program gave my husband back his confidence. The care team knows him by name, understands his routines, and treats him with such dignity.",
    author: "Dorothy Huang",
    relationship: "Wife of a resident",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    rating: 5,
  },
  {
    quote: "What impressed us most was how they handled the transition. The team made moving day feel like a celebration, not a loss. Two months in, my father says this is the happiest he's been in years.",
    author: "Robert Kim",
    relationship: "Son of a resident",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
  },
];
