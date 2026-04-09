import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Golden Oaks Senior Living",
  description: "Get in touch with Golden Oaks Senior Living. We are here to answer your questions and help you plan your next steps.",
  openGraph: {
    title: "Contact Us",
    description: "Get in touch with Golden Oaks Senior Living. We are here to answer your questions and help you plan your next steps.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
