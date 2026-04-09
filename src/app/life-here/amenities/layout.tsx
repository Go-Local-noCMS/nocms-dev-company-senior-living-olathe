import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amenities | Golden Oaks Senior Living",
  description: "Explore fitness centers, gardens, salon services, libraries, and more at Golden Oaks Senior Living.",
  openGraph: {
    title: "Amenities",
    description: "Explore fitness centers, gardens, salon services, libraries, and more at Golden Oaks Senior Living.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
