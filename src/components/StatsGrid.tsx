"use client";

import { useEffect, useRef, useState } from "react";
import { Users, ClipboardList, ShieldCheck, Clock, ArrowRight } from "lucide-react";

interface StatItem {
  icon: "users" | "clipboard" | "shield" | "clock";
  value: string;
  label: string;
  description: string;
}

interface StatsGridProps {
  heading?: string;
  stats?: StatItem[];
  teamCtaText?: string;
  teamCtaHref?: string;
}

const iconMap = {
  users: Users,
  clipboard: ClipboardList,
  shield: ShieldCheck,
  clock: Clock,
};

const defaultStats: StatItem[] = [
  {
    icon: "users",
    value: "24/7",
    label: "Trained Staff On-Site",
    description: "Licensed caregivers and nurses available around the clock for emergencies and support.",
  },
  {
    icon: "clipboard",
    value: "1:6",
    label: "Staff-to-Resident Ratio",
    description: "Industry-leading staffing ratios ensure personalized attention and prompt response times.",
  },
  {
    icon: "shield",
    value: "100%",
    label: "State Licensed & Accredited",
    description: "Full licensure and accreditation from state health departments and industry bodies.",
  },
  {
    icon: "clock",
    value: "15+",
    label: "Years Serving Families",
    description: "Established track record of excellence, trust, and compassionate care in senior living.",
  },
];

const accentColors = [
  { icon: "bg-sand/12 text-sand", number: "text-sand", bar: "bg-sand" },
  { icon: "bg-secondary/15 text-secondary", number: "text-secondary-light", bar: "bg-secondary" },
  { icon: "bg-accent/15 text-accent", number: "text-accent-light", bar: "bg-accent" },
  { icon: "bg-white/10 text-white", number: "text-background", bar: "bg-background" },
];

export function StatsGrid({
  heading = "Your Family's Safety Is Our Promise",
  stats = defaultStats,
  teamCtaText = "Meet Our Team",
  teamCtaHref = "/about#team",
}: StatsGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-primary-dark py-20 lg:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center tracking-tight mb-16"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {(stats ?? []).map((stat, i) => {
            const Icon = iconMap[stat.icon] || Users;
            const colors = accentColors[i % accentColors.length];
            return (
              <div
                key={stat.label}
                className={`relative bg-white/8 border border-white/12 rounded-md p-9 text-center overflow-hidden transition-all duration-350 hover:-translate-y-1 hover:bg-white/12 hover:shadow-xl hover:shadow-black/20 group ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Top accent bar */}
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 w-0 group-hover:w-full ${colors.bar} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`} />

                <div className={`w-[72px] h-[72px] rounded-full mx-auto mb-5 flex items-center justify-center ${colors.icon}`}>
                  <Icon className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className={`font-heading text-4xl font-bold mb-2 ${colors.number}`} style={{ fontVariantNumeric: "tabular-nums" }}>
                  {stat.value}
                </p>
                <p className="text-lg font-semibold text-white mb-3">{stat.label}</p>
                <p className="text-sm text-white/70 leading-relaxed">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Team callout */}
        <div className="text-center mt-12 pt-10 border-t border-white/10">
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-6 leading-relaxed">
            The heart of Golden Oaks is our people. Get to know the caregivers, nurses, and staff who make our community feel like family.
          </p>
          <a
            href={teamCtaHref}
            className="inline-flex items-center gap-2 bg-sand text-primary-dark font-semibold px-7 py-3 rounded-md text-sm hover:bg-white transition-colors"
          >
            {teamCtaText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
