import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources | Golden Oaks Senior Living",
  description: "Helpful resources, guides, and expert advice for families navigating senior living decisions.",
  openGraph: {
    title: "Resources",
    description: "Helpful resources, guides, and expert advice for families navigating senior living decisions.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
