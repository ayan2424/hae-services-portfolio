import type { Metadata } from "next";
import { OsExperience } from "@/components/os/OsExperience";

export const metadata: Metadata = {
  title: "HAE Services — HAE Studio OS Desktop Metaphor Edition",
  description:
    "Interactive Obsidian & Brushed-Gold OS Desktop Metaphor portfolio with draggable windows, tactile metallic hardware chrome, desktop icons, and a floating dock.",
};

export default function OsPage() {
  return <OsExperience />;
}
