export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  photo?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Patricia Moreno",
    title: "Executive Director",
    bio: "With 20+ years in senior care, Dr. Moreno founded Golden Oaks on the belief that every person deserves to age with dignity, purpose, and joy.",
    photo: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=400&q=80",
  },
  {
    name: "James Whitfield, RN",
    title: "Director of Nursing",
    bio: "Board-certified geriatric nurse who leads our clinical team with evidence-based practices, compassion, and a commitment to excellence.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Sarah Kim, CTRS",
    title: "Activities Director",
    bio: "A certified therapeutic recreation specialist who designs 200+ monthly activities to keep residents engaged, active, and connected.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Chef Michael Chen",
    title: "Executive Chef",
    bio: "Culinary Institute graduate who brings farm-to-table dining with seasonal menus, dietary accommodations, and a passion for nutrition.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Angela Torres, LCSW",
    title: "Memory Care Director",
    bio: "Licensed clinical social worker specializing in dementia care with 15 years of experience designing person-centered care programs.",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "David Park",
    title: "Facilities Director",
    bio: "Ensures our buildings, grounds, and amenities are maintained to the highest standards of safety, comfort, and beauty.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
  },
];
