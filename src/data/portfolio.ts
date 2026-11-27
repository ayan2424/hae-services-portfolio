export type DisciplineId =
  | "ebooks"
  | "websites"
  | "web-apps"
  | "native-apps"
  | "seo"
  | "branding"
  | "graphic-design";

export interface Discipline {
  id: DisciplineId;
  code: string;
  shortLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  standards: string[];
  pairsWellWith: string[];
  engagementNote: string;
  featuredCaseSlug: string;
}

export interface CaseStudy {
  slug: string;
  plateNumber: string;
  title: string;
  clientDescriptor: string;
  primaryDiscipline: DisciplineId;
  disciplines: DisciplineId[];
  year: string;
  isIllustrative: boolean;
  specimenLabel: string;
  image: string;
  imageAlt: string;
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  architectureSpecs: { label: string; value: string }[];
  layoutSpan: "feature" | "wide" | "tall" | "standard";
}

export interface ProcessStage {
  numeral: string;
  title: string;
  focus: string;
  description: string;
  artifact: string;
}

export interface StudioStandard {
  title: string;
  detail: string;
}

/**
 * Editable Studio Profile — Update contact email, scheduling URL, and city
 * here once live production details are finalized.
 */
export const STUDIO_PROFILE = {
  brandName: "HAE Services",
  shortMark: "HAE",
  positioningLine: "Publishing, Brand Identity & Software Engineering House",
  email: "commissions@haeservices.studio",
  emailNote: "Editable studio inbox in src/data/portfolio.ts",
  availabilityNote: "Accepting Q2 / Q3 commissions worldwide",
  responseCommitment: "Direct senior response within one business day",
  illustrativeNotice:
    "Curated showcase works below are illustrative studio specimens authored to demonstrate HAE Services' craft standard across all seven disciplines until replaced with client releases.",
};

export const DISCIPLINES: Discipline[] = [
  {
    id: "ebooks",
    code: "I",
    shortLabel: "eBooks",
    title: "eBooks & Digital Publishing",
    summary:
      "End-to-end editorial structuring, bespoke book typography, print-ready hardcover layouts, and reflowable EPUB 3 / Kindle editions built for authors, founders, and thought-leadership houses.",
    deliverables: [
      "Editorial manuscript architecture & chapter pacing",
      "Custom interior typesetting for Print PDF, EPUB 3 & Kindle KPF",
      "Collector-grade cover systems & boxed series direction",
      "Interactive web companion editions & author launch pages",
    ],
    standards: [
      "IDPF / EPUBCheck clean validation",
      "Optical margin alignment & print-safe CMYK bleeds",
      "Accessible semantic reflow across Apple Books & Kindle",
    ],
    pairsWellWith: ["Branding", "Websites", "Graphic Design"],
    engagementNote: "Single flagship book or multi-volume publishing imprint",
    featuredCaseSlug: "meridian-monograph-series",
  },
  {
    id: "websites",
    code: "II",
    shortLabel: "Websites",
    title: "Flagship Websites",
    summary:
      "Architectural brand websites, editorial company flagships, and high-trust conversion experiences engineered in modern Next.js with zero template bloat and sub-second page transitions.",
    deliverables: [
      "Information architecture & executive narrative design",
      "Bespoke design systems & responsive component libraries",
      "Next.js App Router engineering & headless CMS integration",
      "Core Web Vitals tuning & structured metadata",
    ],
    standards: [
      "WCAG 2.1 AA contrast & full keyboard navigation",
      "Zero layout shift responsive grids from 320px to ultra-wide",
      "Clean, maintainable TypeScript & semantic HTML",
    ],
    pairsWellWith: ["Branding", "SEO", "Graphic Design"],
    engagementNote: "Company flagships, product launches, and studio portfolios",
    featuredCaseSlug: "aurelia-architectural-house",
  },
  {
    id: "web-apps",
    code: "III",
    shortLabel: "Web Apps",
    title: "Custom Web Applications",
    summary:
      "Production-grade SaaS products, private client portals, internal operations consoles, and multi-tenant web platforms designed for daily speed, clarity, and durable engineering scale.",
    deliverables: [
      "Workflow mapping, interactive prototyping & UX systems",
      "Full-stack React / Next.js & TypeScript application architecture",
      "Role-based auth, real-time dashboards & API integrations",
      "Design-token UI kits ready for expanding engineering teams",
    ],
    standards: [
      "Strict TypeScript schemas & predictable state management",
      "Zero-jank interaction latency across dense data views",
      "Clear API contracts & comprehensive handover documentation",
    ],
    pairsWellWith: ["Native Apps", "Branding", "Websites"],
    engagementNote: "MVP builds, legacy portal overhauls, and SaaS systems",
    featuredCaseSlug: "vektor-client-ledger",
  },
  {
    id: "native-apps",
    code: "IV",
    shortLabel: "Native Apps",
    title: "Native Mobile Applications",
    summary:
      "Platform-authentic iOS and Android applications engineered for tactile gesture fidelity, offline resilience, biometric security, and effortless App Store & Play Store approval.",
    deliverables: [
      "iOS (SwiftUI) & Android (Kotlin) product interface design",
      "Cross-platform shared domain architecture where appropriate",
      "Offline sync, push notifications & native hardware integrations",
      "Store listing creative, review compliance & release pipelines",
    ],
    standards: [
      "Human Interface & Material platform ergonomics",
      "60fps scrolling, gesture continuity & tactile haptics",
      "Encrypted local storage & battery-conscious networking",
    ],
    pairsWellWith: ["Web Apps", "Branding", "Graphic Design"],
    engagementNote: "Consumer flagships, companion apps, and enterprise mobility",
    featuredCaseSlug: "solstice-private-concierge",
  },
  {
    id: "seo",
    code: "V",
    shortLabel: "SEO",
    title: "Technical SEO & Search Growth",
    summary:
      "Deep crawl architecture, structured schema engineering, content taxonomy, and search performance systems designed to compound qualified organic demand without gimmicks.",
    deliverables: [
      "Full technical crawl, indexation & site-architecture audits",
      "JSON-LD structured data & entity-first topic taxonomies",
      "Core Web Vitals, rendering optimization & internal linking",
      "Editorial search roadmaps & executive reporting dashboards",
    ],
    standards: [
      "Clean server-rendered markup & canonical discipline",
      "Search-intent mapping tied directly to qualified buyer journeys",
      "Zero black-hat tactics — durable search authority only",
    ],
    pairsWellWith: ["Websites", "eBooks", "Web Apps"],
    engagementNote: "Site migrations, launch foundations, and ongoing growth",
    featuredCaseSlug: "kestrel-advisory-index",
  },
  {
    id: "branding",
    code: "VI",
    shortLabel: "Branding",
    title: "Brand Identity Systems",
    summary:
      "Distinctive positioning, custom wordmarks, geometric monograms, color & typography architectures, and exhaustive brand rulebooks that hold coherence across print, screen, and product.",
    deliverables: [
      "Brand positioning, verbal direction & naming refinement",
      "Primary logotype, monogram seals & responsive mark suite",
      "Color, typography, stationery & packaging design language",
      "Comprehensive digital brand guidelines & token specifications",
    ],
    standards: [
      "Optical balance from 16px favicon to architectural signage",
      "Print-tested foil/emboss specs alongside WCAG digital palettes",
      "Complete vector source ownership upon final handover",
    ],
    pairsWellWith: ["Graphic Design", "Websites", "eBooks"],
    engagementNote: "New venture launches, rebrands, and enterprise refreshes",
    featuredCaseSlug: "maison-verre-identity",
  },
  {
    id: "graphic-design",
    code: "VII",
    shortLabel: "Graphic Design",
    title: "Graphic & Editorial Design",
    summary:
      "High-craft visual communication across investor dossiers, campaign art direction, packaging suites, print monographs, and crisp digital asset libraries engineered on disciplined Swiss grids.",
    deliverables: [
      "Executive pitch decks, annual reports & commission dossiers",
      "Exhibition posters, packaging & tactile print collateral",
      "Launch campaign key visuals & cohesive social asset systems",
      "Custom editorial diagrams, iconography & typographic art",
    ],
    standards: [
      "Grid-disciplined typography & custom vector illustration",
      "Press-ready CMYK / Pantone production files & Figma kits",
      "Cohesive visual continuity with brand and web systems",
    ],
    pairsWellWith: ["Branding", "eBooks", "Websites"],
    engagementNote: "Campaign retainers, launch suites, and print productions",
    featuredCaseSlug: "nordic-triennale-campaign",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "meridian-monograph-series",
    plateNumber: "PLATE 01",
    title: "Meridian Monograph Series",
    clientDescriptor: "Independent Executive Publishing House",
    primaryDiscipline: "ebooks",
    disciplines: ["ebooks", "branding", "websites"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-ebooks.jpg",
    imageAlt:
      "Matte-black clothbound hardcover monograph with gold inlay beside a minimalist digital e-reader on dark slate",
    headline:
      "Hardcover monograph typesetting, reflowable EPUB 3 production, and launch flagship built as one edition.",
    summary:
      "A three-volume executive book collection designed simultaneously for linen-bound hardcover press runs, Apple Books / Kindle readers, and a dedicated digital edition showcase.",
    challenge:
      "Most publishing teams separate print typesetting, digital eBook conversion, and web launch marketing across three vendors — resulting in broken typographic rhythm and inconsistent covers.",
    approach:
      "HAE Services authored one master typographic grid and XML-clean manuscript pipeline feeding CMYK press plates, semantic EPUB 3 files, and a cohesive dark-obsidian launch website.",
    deliverables: [
      "288-page hardcover interior & linen foil cover system",
      "Validated EPUB 3 & Kindle KPF reflowable digital editions",
      "Companion reader landing page & chapter preview module",
    ],
    architectureSpecs: [
      { label: "Medium", value: "Print Hardcover + EPUB 3 + Web" },
      { label: "Disciplines", value: "eBooks · Branding · Websites" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "feature",
  },
  {
    slug: "aurelia-architectural-house",
    plateNumber: "PLATE 02",
    title: "Aurelia Architectural House",
    clientDescriptor: "Private Residential & Hospitality Practice",
    primaryDiscipline: "websites",
    disciplines: ["websites", "seo", "branding"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-web.jpg",
    imageAlt:
      "Matte-black ultra-thin laptop displaying a minimalist obsidian and champagne-gold architectural flagship site on a smoked stone desk",
    headline:
      "Editorial flagship website engineered for museum-quiet pacing and international private-client commissions.",
    summary:
      "A bespoke Next.js architectural showcase replacing a slow legacy portfolio with disciplined typography, smooth frame-paced galleries, and structured international search indexing.",
    challenge:
      "High-resolution architectural photography routinely destroys mobile load performance and buries direct commission inquiries beneath heavy animations.",
    approach:
      "We paired restrained obsidian-and-brass material framing with progressive image loading, clean semantic project archives, and a friction-free private consultation composer.",
    deliverables: [
      "Bespoke Next.js App Router flagship & headless CMS schema",
      "Responsive project monograph viewer across desktop & mobile",
      "Technical SEO migration preserving full search equity",
    ],
    architectureSpecs: [
      { label: "Stack", value: "Next.js · TypeScript · Tailwind" },
      { label: "Disciplines", value: "Websites · SEO · Branding" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "wide",
  },
  {
    slug: "vektor-client-ledger",
    plateNumber: "PLATE 03",
    title: "Vektor Private Client Ledger",
    clientDescriptor: "Multi-Family Office & Advisory Platform",
    primaryDiscipline: "web-apps",
    disciplines: ["web-apps", "branding", "websites"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-webapp.jpg",
    imageAlt:
      "Frameless matte-black display monitor presenting a dark obsidian and brushed-gold software ledger workspace on a honed slate desk",
    headline:
      "Custom multi-tenant web application unifying client reporting, document vaults, and structured approvals.",
    summary:
      "A purpose-built web workspace enabling advisory partners and private clients to review holdings, sign governance briefs, and audit quarterly filings in one calm dark-mode interface.",
    challenge:
      "Legacy financial portals overload stakeholders with noisy tables, inconsistent dialogs, and fragmented PDF attachments.",
    approach:
      "We designed a tabular-numeral interface grammar with strict role boundaries, optimistic state transitions, keyboard-first navigation, and modular design tokens.",
    deliverables: [
      "Full-stack React / Next.js application & typed API layer",
      "Document vault, audit trail & multi-role permission model",
      "Reusable component library & dark-surface contrast tokens",
    ],
    architectureSpecs: [
      { label: "Architecture", value: "Multi-Tenant Web Application" },
      { label: "Disciplines", value: "Web Apps · Branding · Websites" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "tall",
  },
  {
    slug: "solstice-private-concierge",
    plateNumber: "PLATE 04",
    title: "Solstice Member Concierge",
    clientDescriptor: "Hospitality & Private Aviation Membership",
    primaryDiscipline: "native-apps",
    disciplines: ["native-apps", "branding", "graphic-design"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-native.jpg",
    imageAlt:
      "Two matte-black titanium smartphones on honed basalt stone displaying obsidian and champagne-gold native mobile interface plates",
    headline:
      "Native iOS and Android member application crafted for instant itinerary control and offline reliability.",
    summary:
      "A quiet, thumb-ergonomic mobile product giving private members direct access to bookings, digital credentials, and encrypted concierge threads across time zones.",
    challenge:
      "Wrapped web views feel sluggish on travel networks and break native platform gestures that discerning mobile users expect immediately.",
    approach:
      "Engineered native navigation patterns, tactile press states, offline itinerary caching, and biometric credential unlocking inside an obsidian-and-gold visual language.",
    deliverables: [
      "Native iOS & Android product design and engineering specs",
      "Offline-first itinerary timeline & encrypted messaging UX",
      "App Store & Google Play showcase collateral & launch kit",
    ],
    architectureSpecs: [
      { label: "Platforms", value: "Native iOS & Android" },
      { label: "Disciplines", value: "Native Apps · Branding · Graphic" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "standard",
  },
  {
    slug: "kestrel-advisory-index",
    plateNumber: "PLATE 05",
    title: "Kestrel Legal & Advisory Index",
    clientDescriptor: "Cross-Border Corporate Advisory Network",
    primaryDiscipline: "seo",
    disciplines: ["seo", "websites"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-seo.jpg",
    imageAlt:
      "Stepped dark obsidian basalt plinths and brushed-gold vertical architectural fins sculpted in directional studio light",
    headline:
      "Technical search architecture, structured entity schema, and multi-region editorial taxonomy.",
    summary:
      "A comprehensive search-engineering foundation transforming hundreds of disconnected partner briefings into an authoritative, cleanly indexed multi-jurisdiction knowledge architecture.",
    challenge:
      "Duplicate regional URLs, client-side rendering traps, and flat navigation prevented high-intent enterprise search queries from reaching authoritative partner guides.",
    approach:
      "Built clean server-rendered URL hierarchies, automated JSON-LD schema graphs, strict canonical routing, and internal topic clusters mapped directly to commercial buyer questions.",
    deliverables: [
      "Technical crawl remediation & server-rendered route matrix",
      "Organization, Article & FAQ JSON-LD structured schema suite",
      "Topic-cluster taxonomy & editorial search playbook",
    ],
    architectureSpecs: [
      { label: "Scope", value: "Technical SEO + Search Taxonomy" },
      { label: "Disciplines", value: "SEO · Websites" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "standard",
  },
  {
    slug: "maison-verre-identity",
    plateNumber: "PLATE 06",
    title: "Maison Verre Identity Suite",
    clientDescriptor: "Bespoke Fragrance & Architectural Objects House",
    primaryDiscipline: "branding",
    disciplines: ["branding", "graphic-design", "websites"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-branding.jpg",
    imageAlt:
      "Heavy black cotton stationery with gold edge-gilding, embossed black rigid slipcase box, and brass fountain pen on dark stone",
    headline:
      "Complete visual identity, brass-foil packaging architecture, and tactile print stationery suite.",
    summary:
      "A ground-up luxury brand house system uniting custom monogram geometry, rigid presentation boxes, edge-gilded cotton stationery, and digital design tokens.",
    challenge:
      "Translating the weight of physical craft into an identity that holds the same quiet authority across embossed rigid packaging and 16-pixel mobile touchpoints.",
    approach:
      "Constructed a geometric monogram grid paired with optical-size display serif typography, exact foil/deboss press specifications, and a tokenized digital brand manual.",
    deliverables: [
      "Primary wordmark, geometric seal & responsive emblem suite",
      "Rigid box packaging, gilt-edge cards & press-ready dielines",
      "Comprehensive Brand Book covering print, digital & tone",
    ],
    architectureSpecs: [
      { label: "Deliverable", value: "Full Identity + Packaging System" },
      { label: "Disciplines", value: "Branding · Graphic Design · Web" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "wide",
  },
  {
    slug: "nordic-triennale-campaign",
    plateNumber: "PLATE 07",
    title: "Nordic Triennale Visual Campaign",
    clientDescriptor: "Contemporary Architecture & Design Exhibition",
    primaryDiscipline: "graphic-design",
    disciplines: ["graphic-design", "ebooks", "branding"],
    year: "2026",
    isIllustrative: true,
    specimenLabel: "Illustrative Studio Specimen",
    image: "/images/work-graphic.jpg",
    imageAlt:
      "Large-format matte charcoal Swiss exhibition print sheets with geometric gold-foil grid layouts and brass architectural ruler on obsidian table",
    headline:
      "Exhibition poster suite, architectural catalogue grids, and cohesive launch campaign collateral.",
    summary:
      "A disciplined graphic design program covering large-format silk-screened posters, printed wayfinding, sponsor dossiers, and synchronized digital launch announcements.",
    challenge:
      "Unifying dozens of physical print formats and digital social cuts without sacrificing Swiss typographic rigor or collapsing into repetitive layouts.",
    approach:
      "Engineered a modular ratio grid anchored by warm gold-foil rules and uncoated charcoal stock — allowing every poster, dossier spread, and digital tile to feel unmistakably authored.",
    deliverables: [
      "A1 exhibition poster series & printed gallery wayfinding",
      "72-page sponsor & press dossier (print + interactive PDF)",
      "Multi-format digital launch campaign & social template kit",
    ],
    architectureSpecs: [
      { label: "System", value: "Swiss Print + Digital Campaign" },
      { label: "Disciplines", value: "Graphic Design · eBooks · Brand" },
      { label: "Classification", value: "Illustrative Studio Specimen" },
    ],
    layoutSpan: "standard",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    numeral: "I",
    title: "Discovery & Architecture",
    focus: "Scope clarity before a single pixel moves",
    description:
      "We map business objectives, audience expectations, and cross-discipline dependencies — whether uniting an eBook with a launch site or pairing a brand refresh with a custom web app.",
    artifact: "Written Architecture & Milestone Scope",
  },
  {
    numeral: "II",
    title: "Editorial & Visual Direction",
    focus: "Bespoke craft language with zero templates",
    description:
      "We establish typography, material hierarchy, layout structure, and content pacing across print, digital, and product surfaces so every touchpoint speaks with one voice.",
    artifact: "Interactive Prototype & Visual System",
  },
  {
    numeral: "III",
    title: "Engineering & Production",
    focus: "Production-grade execution across mediums",
    description:
      "Senior specialists produce press-ready books, clean TypeScript web and native apps, technical SEO foundations, and vector brand suites with zero placeholder shortcuts.",
    artifact: "Tested Builds & Press-Ready Masters",
  },
  {
    numeral: "IV",
    title: "Launch, Indexing & Handover",
    focus: "Built to perform and easy to own",
    description:
      "We verify responsiveness, accessibility, speed, and search indexing prior to release — handing over clean source code, editable tokens, and clear documentation.",
    artifact: "Live Deployment & Full Asset Ownership",
  },
];

export const STUDIO_STANDARDS: StudioStandard[] = [
  {
    title: "Single-House Accountability",
    detail:
      "One senior multidisciplinary direction team connects your book, identity, website, web app, native app, graphic campaign, and SEO without handoff drift.",
  },
  {
    title: "Zero-Template Craft Policy",
    detail:
      "Every layout, typographic hierarchy, software architecture, and brand mark is constructed from first principles around your commercial goals.",
  },
  {
    title: "Full Ownership & Editable Systems",
    detail:
      "You receive clean TypeScript repositories, structured vector brand masters, validated EPUB/print files, and documented design tokens you actually control.",
  },
  {
    title: "Transparent Milestone Structure",
    detail:
      "Fixed-scope deliverables, clear weekly review checkpoints, and honest timelines — built equally for decisive founders and enterprise procurement.",
  },
];

export function getDisciplineById(id: DisciplineId): Discipline {
  return DISCIPLINES.find((d) => d.id === id) ?? DISCIPLINES[0];
}

export function getCaseStudyBySlug(slug: string): CaseStudy {
  return CASE_STUDIES.find((c) => c.slug === slug) ?? CASE_STUDIES[0];
}
