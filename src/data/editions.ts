export type EditionKey =
  | "folio"
  | "prism"
  | "atelier"
  | "vault"
  | "bento"
  | "swiss"
  | "glass"
  | "bauhaus"
  | "stack"
  | "terminal"
  | "os"
  | "spatial"
  | "editions";

export type EditionCategoryId =
  | "core"
  | "morphism"
  | "bold"
  | "layouts"
  | "interactive";

export interface EditionDefinition {
  key: Exclude<EditionKey, "editions">;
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
  editionKeys: Exclude<EditionKey, "editions">[];
  rationale: string;
}

export const EDITION_CATEGORIES: { id: EditionCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All 12 Editions" },
  { id: "core", label: "Core & Clean" },
  { id: "morphism", label: "Depth & Morphism" },
  { id: "bold", label: "Bold & Experimental" },
  { id: "layouts", label: "Layout Architectures" },
  { id: "interactive", label: "Interactive UX" },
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
  {
    key: "bento",
    code: "05",
    label: "Bento",
    fullLabel: "Sovereign Bento",
    href: "/bento",
    category: "layouts",
    categoryLabel: "Layout Architectures",
    styleTags: ["Bento Grid", "Dark Mode OLED", "Micro-Interactions"],
    summary:
      "Japanese lunchbox-inspired asymmetric rounded modules presenting the HAE emblem, live work switcher, all 7 services, and instant contact in one glance.",
    bestFor: "Full-stack engineers, digital product studios, and rapid executive scanning",
    previewImage: "/images/work-web.jpg",
    previewAlt: "Ultra-thin matte-black laptop displaying obsidian architectural flagship",
  },
  {
    key: "swiss",
    code: "06",
    label: "Swiss",
    fullLabel: "Swiss Modular",
    href: "/swiss",
    category: "core",
    categoryLabel: "Core & Clean",
    styleTags: ["Swiss International", "Exaggerated Minimalism", "Exposed Wireframe"],
    summary:
      "Oversized typographic-first headlines locked inside visible razor-thin gold architectural grid rules and numbered modular columns.",
    bestFor: "Architecture firms, senior design systems teams, and technical agencies",
    previewImage: "/images/work-graphic.jpg",
    previewAlt: "Large-format matte charcoal Swiss exhibition print sheets with gold rules",
  },
  {
    key: "glass",
    code: "07",
    label: "Glass",
    fullLabel: "Liquid Gold & Aurora",
    href: "/glass",
    category: "morphism",
    categoryLabel: "Depth & Morphism",
    styleTags: ["Liquid Glass", "Golden Aurora Mesh", "Soft UI & Tactile Clay"],
    summary:
      "Frosted obsidian glass panes floating above soft champagne-gold aurora light fields with high-contrast WCAG Soft-UI tactile controls.",
    bestFor: "AI-era startups, spatial product designers, and futuristic brand showcases",
    previewImage: "/images/work-seo.jpg",
    previewAlt: "Stepped obsidian basalt plinths and brushed-gold vertical architectural fins",
  },
  {
    key: "bauhaus",
    code: "08",
    label: "Bauhaus",
    fullLabel: "Gold Neobrutal & Bauhaus",
    href: "/bauhaus",
    category: "bold",
    categoryLabel: "Bold & Experimental",
    styleTags: ["Neobrutalism", "Bauhaus Constructivism", "Bold Geometric"],
    summary:
      "Heavy brushed-gold outlines, hard solid-gold offset blocks, precision Constructivist geometry, and unmistakable high-contrast asymmetric cards.",
    bestFor: "Bold creative studios, indie product launches, and standout brand campaigns",
    previewImage: "/images/work-graphic.jpg",
    previewAlt: "Geometric gold-foil poster layout with architectural brass ruler",
  },
  {
    key: "stack",
    code: "09",
    label: "Stack",
    fullLabel: "Sticky Stack & Masonry",
    href: "/stack",
    category: "layouts",
    categoryLabel: "Layout Architectures",
    styleTags: ["Sticky-Stacking Cards", "Scrollytelling", "Masonry Gallery"],
    summary:
      "Scroll-driven narrative where full-width obsidian case studies physically stack atop one another before opening into a multi-aspect masonry gallery.",
    bestFor: "Brand storytelling agencies, visual directors, and multi-discipline portfolios",
    previewImage: "/images/work-ebooks.jpg",
    previewAlt: "Hardcover monograph and digital reader arranged on dark slate",
  },
  {
    key: "terminal",
    code: "10",
    label: "Terminal",
    fullLabel: "HAE Command CLI",
    href: "/terminal",
    category: "interactive",
    categoryLabel: "Interactive UX",
    styleTags: ["Terminal / CLI UX", "Split-Screen", "Developer Native"],
    summary:
      "Interactive command-line shell paired with a live split-screen obsidian specimen monitor — run help, services, works, open 1-7, or commission.",
    bestFor: "Software engineers, CTO buyers, SaaS founders, and technical due diligence",
    previewImage: "/images/work-webapp.jpg",
    previewAlt: "Dark obsidian software ledger interface on frameless monitor",
  },
  {
    key: "os",
    code: "11",
    label: "Studio OS",
    fullLabel: "HAE Studio OS",
    href: "/os",
    category: "interactive",
    categoryLabel: "Interactive UX",
    styleTags: ["OS Desktop Metaphor", "Skeuomorphic Hardware", "Draggable Windows"],
    summary:
      "Interactive dark-gold desktop workspace with tactile metallic bevels, draggable and focusable obsidian windows, desktop folders, and a floating dock.",
    bestFor: "Product designers, creative technologists, and memorable interactive pitches",
    previewImage: "/images/work-native.jpg",
    previewAlt: "Obsidian hardware devices presenting gold mobile system screens",
  },
  {
    key: "spatial",
    code: "12",
    label: "Spatial",
    fullLabel: "3D Spatial & Studio Desk",
    href: "/spatial",
    category: "interactive",
    categoryLabel: "Interactive UX",
    styleTags: ["3D Spatial Stage", "Desk Exploration", "Kinetic Micro-UX"],
    summary:
      "Pointer-reactive 3D perspective studio desk uniting the 3D crystal HAE cube, inspectable physical craft artifacts, tilt-responsive cards, and kinetic type.",
    bestFor: "Creative developers, 3D & brand directors, and tactile studio experiences",
    previewImage: "/images/work-branding.jpg",
    previewAlt: "Tactile studio desk artifacts in matte black cotton and brushed brass",
  },
];

export const FLAGSHIP_EDITIONS = ALL_EDITIONS.filter((e) => e.flagship);

export const ROLE_RECOMMENDATIONS: RoleRecommendation[] = [
  {
    role: "Full-Stack / Software Engineering Clients",
    combination: "Dark Mode OLED + Bento Grid + Interactive CLI",
    editionKeys: ["bento", "terminal", "vault"],
    rationale:
      "Communicates engineering discipline immediately through dense scannable Bento modules or an interactive command shell.",
  },
  {
    role: "Digital Agency / Multidisciplinary Studio Pitch",
    combination: "Swiss Modular / Dark Premium + Case-Study UX + Scrollytelling",
    editionKeys: ["folio", "swiss", "stack"],
    rationale:
      "Pairs architectural authority with deep problem-approach-deliverable narratives and clear commission calls to action.",
  },
  {
    role: "UI/UX & Digital Product Buyers",
    combination: "Minimalism / Editorial / Liquid Glass + Micro-Interactions",
    editionKeys: ["atelier", "glass", "prism"],
    rationale:
      "Proves interface taste, tactile precision, accessibility discipline, and optical layering without visual clutter.",
  },
  {
    role: "Creative Directors & 3D / Interactive Launches",
    combination: "Dark Canvas + 3D Spatial Desk + OS Desktop Metaphor",
    editionKeys: ["spatial", "os", "prism"],
    rationale:
      "Turns the portfolio itself into a memorable physical or software artifact clients share internally.",
  },
  {
    role: "Bold Brands, Publishers & Campaign Launches",
    combination: "Gold Neobrutalism / Bauhaus + Masonry Gallery + Editorial Folio",
    editionKeys: ["bauhaus", "stack", "folio"],
    rationale:
      "Stands apart from lookalike agency templates with decisive geometry, confident contrast, and tactile print authority.",
  },
];

export function getEditionByKey(key: EditionKey): EditionDefinition | undefined {
  if (key === "editions") return undefined;
  return ALL_EDITIONS.find((e) => e.key === key);
}
