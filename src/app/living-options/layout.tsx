import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Living Options | Golden Oaks Senior Living",
  description: "Compare Independent Living, Assisted Living, and Memory Care options at Golden Oaks. Find the right fit for your loved one.",
  openGraph: {
    title: "Living Options",
    description: "Compare Independent Living, Assisted Living, and Memory Care options at Golden Oaks. Find the right fit for your loved one.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
