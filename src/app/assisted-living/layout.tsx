import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assisted Living | Golden Oaks Senior Living",
  description: "Compassionate daily support, medication management, and personalized care in a warm, home-like environment at Golden Oaks.",
  openGraph: {
    title: "Assisted Living",
    description: "Compassionate daily support, medication management, and personalized care in a warm, home-like environment at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
