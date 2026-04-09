import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Independent Living | Golden Oaks Senior Living",
  description: "Active, maintenance-free senior living with chef-prepared dining, fitness programs, and vibrant social life at Golden Oaks.",
  openGraph: {
    title: "Independent Living",
    description: "Active, maintenance-free senior living with chef-prepared dining, fitness programs, and vibrant social life at Golden Oaks.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
