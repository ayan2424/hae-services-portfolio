import type { Metadata } from "next";
import { SpatialExperience } from "@/components/spatial/SpatialExperience";

export const metadata: Metadata = {
  title: "HAE Services — 3D Spatial Stage & Interactive Studio Desk Edition",
  description:
    "Obsidian & Sovereign Gold 3D spatial showcase uniting the interactive 3D glass HAE cube, explorable studio desk artifacts, pointer-tilt micro-interactions, and kinetic typography.",
};

export default function SpatialPage() {
  return <SpatialExperience />;
}
