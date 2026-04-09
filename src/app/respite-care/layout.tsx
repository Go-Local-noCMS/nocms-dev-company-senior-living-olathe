import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Respite Care | Golden Oaks Senior Living",
  description: "Short-term respite stays at Golden Oaks give caregivers a well-deserved break while your loved one enjoys expert care and community.",
  openGraph: {
    title: "Respite Care",
    description: "Short-term respite stays at Golden Oaks give caregivers a well-deserved break while your loved one enjoys expert care and community.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
