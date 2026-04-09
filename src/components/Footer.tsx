import { Phone, Mail, MapPin, Heart, ArrowUpRight, Facebook, Instagram, Youtube } from "lucide-react";
import { LeafVinePattern } from "@/components/LeafVinePattern";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  companyName?: string;
  tagline?: string;
  phone?: string;
  email?: string;
  address?: string;
  columns?: FooterColumn[];
}

export function Footer({
  companyName = "Golden Oaks Senior Living",
  tagline = "Where Every Day Feels Like Home",
  phone = "(555) 123-4567",
  email = "hello@goldenoaks.com",
  address = "4250 Parkside Drive, Oakville, CA 94501",
  columns = [],
}: FooterProps) {
  const defaultColumns: FooterColumn[] = columns.length > 0 ? columns : [
    {
      title: "Living Options",
      links: [
        { label: "Living Options Overview", href: "/living-options" },
        { label: "Independent Living", href: "/independent-living" },
        { label: "Assisted Living", href: "/assisted-living" },
        { label: "Memory Care", href: "/memory-care" },
        { label: "Respite / Short-Term", href: "/respite-care" },
        { label: "Floor Plans & Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Life & Community",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/about/our-team" },
        { label: "Life Here", href: "/life-here" },
        { label: "Dining & Nutrition", href: "/life-here/dining" },
        { label: "Amenities", href: "/life-here/amenities" },
        { label: "Testimonials", href: "/#testimonials" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Resource Center", href: "/resources" },
        { label: "Blog & Guides", href: "/blog" },
        { label: "FAQ", href: "/faq" },
        { label: "Financial Help", href: "/resources/financial-help" },
        { label: "Understanding Costs", href: "/pricing" },
      ],
    },
    {
      title: "Get In Touch",
      links: [
        { label: "Schedule a Tour", href: "/schedule-tour" },
        { label: "Contact Us", href: "/contact" },
        { label: "Request Pricing", href: "/pricing" },
        { label: "Careers", href: "/about/our-team" },
      ],
    },
  ];

  return (
    <footer className="bg-rich-brown text-white/90 relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />

      <LeafVinePattern opacity={0.04} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Top row: logo & contact */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 pb-10 mb-10 border-b border-white/10">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-3">
              <svg viewBox="0 0 100 100" className="h-9 w-9" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M50 10 Q70 20 75 40 Q80 50 75 60 Q70 70 50 80 Q30 70 25 60 Q20 50 25 40 Q30 20 50 10 M50 25 Q55 30 58 35 M50 35 Q60 40 65 45 M45 40 Q40 45 38 50"
                  fill="none" stroke="#5F7A5E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                />
                <ellipse cx="50" cy="50" rx="8" ry="10" fill="#B5654A" />
              </svg>
              <span className="font-heading text-xl font-bold text-white tracking-tight">
                {companyName}
              </span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed">
              {tagline}. We&apos;re here to support you and your family through every step of the senior living journey.
            </p>
          </div>
          <div className="text-sm text-white/65 space-y-2 lg:text-right">
            <div className="flex items-center gap-2 lg:justify-end">
              <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              {address}
            </div>
            <div className="flex items-center gap-2 lg:justify-end">
              <Phone className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-white transition-colors">
                {phone}
              </a>
              <span className="mx-1">&middot;</span>
              <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                {email}
              </a>
            </div>
            <p className="text-white/50 text-xs">Mon&ndash;Fri: 9am&ndash;5pm &middot; Sat&ndash;Sun: 10am&ndash;4pm</p>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {defaultColumns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm font-semibold text-white tracking-wide uppercase mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/65 hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-50 transition-all"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-xs text-white/50">
              <a href="/privacy" className="hover:text-white/80 transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white/80 transition-colors">Terms of Use</a>
              <a href="/accessibility" className="hover:text-white/80 transition-colors">Accessibility</a>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="h-9 w-9 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-colors" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
