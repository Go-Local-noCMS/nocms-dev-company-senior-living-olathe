import { Linkedin, Mail } from "lucide-react";

interface TeamMember {
  name: string;
  title: string;
  bio: string;
  photo?: string;
}

interface TeamGridProps {
  heading?: string;
  subheading?: string;
  members?: TeamMember[];
}

const defaultMembers: TeamMember[] = [
  {
    name: "Dr. Patricia Moreno",
    title: "Executive Director",
    bio: "With 20+ years in senior care, Dr. Moreno founded Golden Oaks on the belief that every person deserves to age with dignity.",
    photo: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=400&q=80",
  },
  {
    name: "James Whitfield",
    title: "Director of Nursing",
    bio: "Board-certified geriatric nurse who leads our clinical team with compassion and evidence-based best practices.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Sarah Kim",
    title: "Activities Director",
    bio: "A certified recreational therapist who designs 200+ monthly activities to keep residents engaged, active, and connected.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Michael Chen",
    title: "Executive Chef",
    bio: "Culinary Institute graduate who brings farm-to-table dining with seasonal menus and full dietary accommodations.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
];

export function TeamGrid({
  heading = "Meet Our Leadership Team",
  subheading = "The heart of Golden Oaks is our people — passionate professionals dedicated to making every day meaningful.",
  members = defaultMembers,
}: TeamGridProps) {
  return (
    <section id="team" className="py-20 lg:py-28 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-4"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>
        {subheading && (
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-16">
            {subheading}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(members ?? []).map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-md overflow-hidden border border-text/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="aspect-[3/4] bg-primary-light overflow-hidden">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={400}
                    height={533}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primary/20">
                    <span className="font-heading text-6xl font-bold">{member.name[0]}</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-text mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-semibold mb-3">{member.title}</p>
                <p className="text-sm text-text/65 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
