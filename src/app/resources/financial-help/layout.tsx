import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Help | Golden Oaks Senior Living",
  description: "Understanding senior living costs, insurance options, VA benefits, and financial assistance programs at Golden Oaks.",
  openGraph: {
    title: "Financial Help",
    description: "Understanding senior living costs, insurance options, VA benefits, and financial assistance programs at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
