import type { Metadata } from "next";
import { AboutPageClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Arpit — Full Stack Developer, his experience, education, hobbies, and philosophy.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
