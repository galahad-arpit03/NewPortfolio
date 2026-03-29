import type { Metadata } from "next";
import { ContactPageClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Arpit — Full Stack Developer. Available for projects, collaborations, and conversations.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
