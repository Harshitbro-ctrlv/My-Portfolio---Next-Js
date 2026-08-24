import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Harshit Mishra — email, GitHub, LinkedIn, LeetCode and résumé, or leave a message directly.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Harshit Mishra",
    description: "Let's build something that actually works.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <Contact />;
}
