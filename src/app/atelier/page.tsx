import type { Metadata } from "next";
import { AtelierExperience } from "@/components/atelier/AtelierExperience";

export const metadata: Metadata = {
  title: "HAE Services — Sovereign Atelier Edition",
  description:
    "Sovereign Atelier editorial showcase edition for HAE Services covering eBooks, websites, web apps, native mobile apps, SEO, branding, and graphic design.",
};

export default function AtelierPage() {
  return <AtelierExperience />;
}
