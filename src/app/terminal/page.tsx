import type { Metadata } from "next";
import { TerminalExperience } from "@/components/terminal/TerminalExperience";

export const metadata: Metadata = {
  title: "HAE Services — Interactive Command CLI Edition",
  description:
    "Obsidian & Sovereign Gold interactive Terminal / CLI portfolio paired with a split-screen visual specimen monitor for HAE Services.",
};

export default function TerminalPage() {
  return <TerminalExperience />;
}
