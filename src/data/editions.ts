export type EditionKey = "folio" | "prism" | "atelier" | "vault";

export type EditionCategoryId = "core" | "morphism";

export interface EditionDefinition {
  key: EditionKey;
  code: string;
  label: string;
  fullLabel: string;
  href: string;
  category: EditionCategoryId;
  categoryLabel: string;
  styleTags: string[];
  summary: string;
  bestFor: string;
  previewImage: string;
  previewAlt: string;
  flagship?: boolean;
}

export interface RoleRecommendation {
  role: string;
  combination: string;
  editionKeys: EditionKey[];
  rationale: string;
}

export const EDITION_CATEGORIES: { id: EditionCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All 4 Editions" },
  { id: "core", label: "Core & Clean" },
  { id: "morphism", label: "Depth & Morphism" },
];

export const ALL_EDITIONS: EditionDefinition[] = [
  {
    key: "folio",
    code: "01",
    label: "Folio",
    fullLabel: "Editorial Folio",
    href: "/",
    category: "core",
    categoryLabel: "Core & Clean",
    styleTags: ["Editorial Magazine", "Minimalism", "Flat Architectural"],
    summary:
      "Archival serif monograph with razor-sharp hairlines, asymmetric slipcase opening, and live 7-discipline specimen bridge.",
    bestFor: "Executive publishing houses, luxury brands, and editorial studios",
    previewImage: "/images/work-ebooks.jpg",
    previewAlt: "Matte-black clothbound monograph with gold foil inlay",
    flagship: true,
  },
  {
    key: "prism",
    code: "02",
    label: "Prism",
    fullLabel: "Sovereign Prism",
    href: "/prism",
    category: "morphism",
    categoryLabel: "Depth & Morphism",
    styleTags: ["3D Optical Glass", "Rounded Monolith", "OLED Dark"],
    summary:
      "Concentric rounded obsidian vessels anchored by a real 6-face GPU 3D smoked-gold glass cube suspending the HAE emblem.",
    bestFor: "Modern software houses, mobile app studios, and flagship product teams",
    previewImage: "/images/work-native.jpg",
    previewAlt: "Matte-black titanium smartphones displaying dark gold interfaces",
    flagship: true,
  },
  {
    key: "atelier",
    code: "03",
    label: "Atelier",
    fullLabel: "Sovereign Atelier",
    href: "/atelier",
    category: "core",
    categoryLabel: "Core & Clean",
    styleTags: ["Cinematic Full-Bleed", "Editorial Serif", "Case-Study First"],
    summary:
      "Monumental Bodoni Moda typography paired with a 4-panel expanding panoramic showcase curtain and sticky plate archive.",
    bestFor: "Creative directors, hospitality brands, and high-ticket agency pitches",
    previewImage: "/images/work-branding.jpg",
    previewAlt: "Edge-gilded black cotton stationery and rigid slipcase box",
    flagship: true,
  },
  {
    key: "vault",
    code: "04",
    label: "Vault",
    fullLabel: "Obsidian Vault",
    href: "/vault",
    category: "core",
    categoryLabel: "Core & Clean",
    styleTags: ["Dark Mode OLED", "Split Executive", "Scope Builder"],
    summary:
      "High-trust enterprise command hero with a 3-point assurance ledger, live 7-plate specimen deck, and instant multi-discipline scope selector.",
    bestFor: "Enterprise software clients, B2B advisory buyers, and technical retainers",
    previewImage: "/images/work-webapp.jpg",
    previewAlt: "Frameless matte-black display presenting obsidian software workspace",
    flagship: true,
  },
];

export const FLAGSHIP_EDITIONS = ALL_EDITIONS.filter((e) => e.flagship);

export const ROLE_RECOMMENDATIONS: RoleRecommendation[] = [
  {
    role: "Executive Publishing & Editorial Brands",
    combination: "Editorial Folio + Sovereign Atelier",
    editionKeys: ["folio", "atelier"],
    rationale:
      "Archival serif authority with a cinematic expanding showcase for high-ticket agency pitches.",
  },
  {
    role: "Modern Software & Product Teams",
    combination: "Sovereign Prism + Obsidian Vault",
    editionKeys: ["prism", "vault"],
    rationale:
      "Optical 3D depth for flagship product teams, paired with a high-trust enterprise command hero.",
  },
  {
    role: "Multidisciplinary Studio Pitch",
    combination: "Editorial Folio + Obsidian Vault + Sovereign Atelier",
    editionKeys: ["folio", "vault", "atelier"],
    rationale:
      "Clean editorial structure, instant scope selection, and case-study-first presentation under one black & gold palette.",
  },
];

export function getEditionByKey(key: EditionKey): EditionDefinition | undefined {
  return ALL_EDITIONS.find((e) => e.key === key);
}
