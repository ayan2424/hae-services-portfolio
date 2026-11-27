import type { Metadata } from "next";
import { GlassExperience } from "@/components/glass/GlassExperience";

export const metadata: Metadata = {
  title: "HAE Services — Liquid Gold & Aurora Glassmorphism Edition",
  description:
    "Obsidian & Golden Aurora Glassmorphism, Liquid Glass, and High-Contrast Dark Soft UI Evolution portfolio for HAE Services.",
};

export default function GlassPage() {
  return <GlassExperience />;
}
