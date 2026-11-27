import type { Metadata } from "next";
import { StackExperience } from "@/components/stack/StackExperience";

export const metadata: Metadata = {
  title: "HAE Services — Sticky-Stacking Scrollytelling & Masonry Edition",
  description:
    "Obsidian & Sovereign Gold single-page scrollytelling with sticky-stacking case study cards and a multi-aspect Masonry visual gallery for HAE Services.",
};

export default function StackPage() {
  return <StackExperience />;
}
