import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | Golden Oaks Senior Living",
  description: "Answers to common questions about senior living costs, care levels, daily life, and what to expect at Golden Oaks.",
  openGraph: {
    title: "FAQ",
    description: "Answers to common questions about senior living costs, care levels, daily life, and what to expect at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
