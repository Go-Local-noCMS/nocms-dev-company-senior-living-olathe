import { ArrowRight } from "lucide-react";

interface ActivityCardProps {
  name: string;
  category: string;
  image?: string;
  description: string;
  href?: string;
}

export function ActivityCard({
  name,
  category,
  image,
  description,
  href = "#",
}: ActivityCardProps) {
  return (
    <a
      href={href}
      className="group block bg-white rounded-md border border-text/5 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="relative h-48 bg-surface overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            width={400}
            height={300}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/8 to-accent/8 flex items-center justify-center">
            <span className="text-primary/20 font-heading text-3xl font-bold">{name[0]}</span>
          </div>
        )}
        <span className="absolute top-3 left-3 bg-primary-light text-primary-dark text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-text group-hover:text-primary transition-colors mb-2">
          {name}
        </h3>
        <p className="text-sm text-text/65 leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>
        <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
          Learn More
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
