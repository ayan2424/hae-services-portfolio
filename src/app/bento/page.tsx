import type { Metadata } from "next";
import { BentoExperience } from "@/components/bento/BentoExperience";

export const metadata: Metadata = {
  title: "HAE Services — Sovereign Bento Edition",
  description:
    "Obsidian & Sovereign Gold Bento Grid portfolio for HAE Services across eBooks, websites, web apps, native mobile apps, SEO, branding, and graphic design.",
};

export default function BentoPage() {
  return <BentoExperience />;
}
