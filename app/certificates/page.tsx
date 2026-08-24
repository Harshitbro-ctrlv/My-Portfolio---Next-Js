import type { Metadata } from "next";
import { Certificates } from "@/components/sections/certificates";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Certifications held by Harshit Mishra — Generative AI, Blockchain, JavaScript and Python — each listed with its issuer, date and subject.",
  alternates: { canonical: "/certificates" },
  openGraph: {
    title: "Certificates | Harshit Mishra",
    description: "Courses finished, with the subject named.",
    url: "/certificates",
  },
};

export default function CertificatesPage() {
  return <Certificates />;
}
