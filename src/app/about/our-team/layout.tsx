import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Golden Oaks Senior Living",
  description: "Meet the compassionate caregivers, nurses, and staff who make Golden Oaks feel like family.",
  openGraph: {
    title: "Our Team",
    description: "Meet the compassionate caregivers, nurses, and staff who make Golden Oaks feel like family.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
