import type { Metadata } from "next";
import { EditionsGallery } from "@/components/editions/EditionsGallery";

export const metadata: Metadata = {
  title: "HAE Services — All 12 Obsidian & Sovereign Gold Portfolio Editions",
  description:
    "Compare all 12 Obsidian & Sovereign Gold design editions for HAE Services across Core Minimalism, Swiss Grid, Liquid Glass, Bauhaus Neobrutalism, Bento, Sticky Stack, CLI Terminal, Studio OS, and 3D Spatial Desk.",
};

export default function EditionsPage() {
  return <EditionsGallery />;
}
