import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Life Here | Golden Oaks Senior Living",
  description: "Discover the vibrant daily life at Golden Oaks with 200+ monthly activities, wellness programs, and social events.",
  openGraph: {
    title: "Life Here",
    description: "Discover the vibrant daily life at Golden Oaks with 200+ monthly activities, wellness programs, and social events.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
