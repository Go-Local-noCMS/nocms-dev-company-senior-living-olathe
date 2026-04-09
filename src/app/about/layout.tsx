import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Golden Oaks Senior Living",
  description: "Learn about Golden Oaks' mission, history, and the compassionate team that makes our community feel like home.",
  openGraph: {
    title: "About Us",
    description: "Learn about Golden Oaks' mission, history, and the compassionate team that makes our community feel like home.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
