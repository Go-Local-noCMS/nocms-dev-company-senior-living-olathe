import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule a Tour | Golden Oaks Senior Living",
  description: "Schedule a personal tour of Golden Oaks Senior Living. Tours available 7 days a week — no commitment, just a friendly visit.",
  openGraph: {
    title: "Schedule a Tour",
    description: "Schedule a personal tour of Golden Oaks Senior Living. Tours available 7 days a week — no commitment, just a friendly visit.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
