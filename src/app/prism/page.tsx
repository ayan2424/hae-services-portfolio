import type { Metadata } from "next";
import { PrismExperience } from "@/components/prism/PrismExperience";

export const metadata: Metadata = {
  title: "HAE Services — Sovereign Prism Edition",
  description:
    "Sovereign Prism monolith portfolio edition for HAE Services spanning eBooks, flagship websites, web apps, native apps, SEO, branding, and graphic design.",
};

export default function PrismPage() {
  return <PrismExperience />;
}
