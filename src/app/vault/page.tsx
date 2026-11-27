import type { Metadata } from "next";
import { VaultExperience } from "@/components/vault/VaultExperience";

export const metadata: Metadata = {
  title: "HAE Services — Obsidian Vault Edition",
  description:
    "Obsidian Vault executive showcase and interactive multi-discipline scope builder for HAE Services across eBooks, websites, web apps, native apps, SEO, branding, and graphic design.",
};

export default function VaultPage() {
  return <VaultExperience />;
}
