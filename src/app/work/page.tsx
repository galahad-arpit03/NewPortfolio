import type { Metadata } from "next";
import { WorkPageClient } from "./WorkClient";

export const metadata: Metadata = {
  title: "Work",
  description: "Arpit's portfolio of projects — real-time chat, e-learning, analytics dashboards, and more.",
};

export default function WorkPage() {
  return <WorkPageClient />;
}
