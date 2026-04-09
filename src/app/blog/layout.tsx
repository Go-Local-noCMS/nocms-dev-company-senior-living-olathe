import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Resources | Golden Oaks Senior Living",
  description: "Helpful articles, guides, and expert advice for families navigating senior living decisions.",
  openGraph: {
    title: "Blog & Resources",
    description: "Helpful articles, guides, and expert advice for families navigating senior living decisions.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
