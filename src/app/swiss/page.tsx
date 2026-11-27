import type { Metadata } from "next";
import { SwissExperience } from "@/components/swiss/SwissExperience";

export const metadata: Metadata = {
  title: "HAE Services — Swiss Modular & Exposed Wireframe Edition",
  description:
    "Exaggerated Minimalism, International Swiss Style, and Exposed Architectural Grid portfolio for HAE Services in Obsidian & Sovereign Gold.",
};

export default function SwissPage() {
  return <SwissExperience />;
}
