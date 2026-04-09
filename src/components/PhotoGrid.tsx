"use client";

interface PhotoItem {
  label: string;
  image: string;
  alt: string;
}

interface PhotoGridProps {
  heading?: string;
  description?: string;
  photos?: PhotoItem[];
}

const defaultPhotos: PhotoItem[] = [
  { label: "Dining & Social Hours", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", alt: "Dining experience with social gathering" },
  { label: "Arts & Crafts", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", alt: "Creative art and crafts class" },
  { label: "Gardens & Outdoors", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80", alt: "Senior walking in garden" },
  { label: "Game Nights & Entertainment", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80", alt: "Game night and social entertainment" },
  { label: "Fitness & Wellness", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", alt: "Fitness and wellness activity" },
  { label: "Community Celebrations", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80", alt: "Community gathering and celebration" },
];

export function PhotoGrid({
  heading = "A Day in the Life at Golden Oaks",
  description = "From morning yoga to evening socials, every day brings something to look forward to. Our residents enjoy a vibrant calendar of activities, wellness programs, and opportunities to build lasting friendships.",
  photos = defaultPhotos,
}: PhotoGridProps) {
  const items = photos ?? [];
  if (items.length === 0) return null;

  return (
    <section id="life" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text text-center tracking-tight mb-4"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>
        {description && (
          <p className="text-lg text-text/70 text-center max-w-2xl mx-auto leading-relaxed mb-12">
            {description}
          </p>
        )}

        {/* Masonry-style grid — 4 columns, first item spans 2x2, fourth item spans 2x1 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {items.map((photo, i) => (
            <div
              key={photo.label}
              className={`relative overflow-hidden rounded-md min-h-[220px] shadow-md group ${
                i === 0
                  ? "col-span-2 row-span-2 min-h-[460px]"
                  : i === 3
                    ? "col-span-2 md:col-span-2"
                    : ""
              }`}
            >
              <img
                src={photo.image}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                width={800}
                height={600}
              />
              {/* Hover label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-text/75 via-text/35 to-transparent text-white text-sm font-semibold translate-y-full group-hover:translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {photo.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-8 flex-wrap">
          <a href="#" className="text-primary font-semibold hover:text-secondary transition-colors">
            See Our Events Calendar &rarr;
          </a>
          <a href="#" className="text-primary font-semibold hover:text-secondary transition-colors">
            View Photo Gallery &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
