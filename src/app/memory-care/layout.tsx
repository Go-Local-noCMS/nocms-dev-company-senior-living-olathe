import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Memory Care | Golden Oaks Senior Living",
  description: "Specialized Alzheimer's and dementia care in a secure, nurturing environment with evidence-based programs at Golden Oaks.",
  openGraph: {
    title: "Memory Care",
    description: "Specialized Alzheimer's and dementia care in a secure, nurturing environment with evidence-based programs at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
