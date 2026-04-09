import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Golden Oaks Senior Living",
  description: "Transparent, honest pricing for Independent Living, Assisted Living, and Memory Care at Golden Oaks.",
  openGraph: {
    title: "Pricing",
    description: "Transparent, honest pricing for Independent Living, Assisted Living, and Memory Care at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
