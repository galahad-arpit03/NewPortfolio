import type { Metadata } from "next";
import { SkillsPageClient } from "./SkillsClient";

export const metadata: Metadata = {
  title: "Skills",
  description: "Arpit's technical skills and toolchain — frontend, backend, databases, DevOps, and design.",
};

export default function SkillsPage() {
  return <SkillsPageClient />;
}
