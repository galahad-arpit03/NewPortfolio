import type { Metadata } from "next";
import { JournalPageClient } from "./JournalClient";

export const metadata: Metadata = {
  title: "Journal",
  description: "Arpit's developer journal — tutorials, musings, and deep dives into software development.",
};

export default function JournalPage() {
  return <JournalPageClient />;
}
