import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dining | Golden Oaks Senior Living",
  description: "Chef-prepared, farm-to-table dining with seasonal menus and full dietary accommodations at Golden Oaks Senior Living.",
  openGraph: {
    title: "Dining",
    description: "Chef-prepared, farm-to-table dining with seasonal menus and full dietary accommodations at Golden Oaks Senior Living.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
