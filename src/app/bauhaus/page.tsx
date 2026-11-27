import type { Metadata } from "next";
import { BauhausExperience } from "@/components/bauhaus/BauhausExperience";

export const metadata: Metadata = {
  title: "HAE Services — Gold Neobrutalism & Bauhaus Constructivism Edition",
  description:
    "Bold Obsidian & Sovereign Gold Neobrutalist and Bauhaus Constructivist portfolio for HAE Services with hard offset geometry and asymmetric showcase blocks.",
};

export default function BauhausPage() {
  return <BauhausExperience />;
}
