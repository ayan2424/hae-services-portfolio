---
name: HAE Services
description: Unified Obsidian & Sovereign Gold design system expressed across 12 live-switchable portfolio editions (Editorial Folio, Sovereign Prism, Sovereign Atelier, Obsidian Vault, Sovereign Bento, Swiss Modular, Liquid Gold & Aurora, Gold Neobrutal & Bauhaus, Sticky Stack & Masonry, Command CLI, Studio OS, and 3D Spatial Desk).
colors:
  gold: "#d4af6a"
  gold-bright: "#e6c785"
  gold-muted: "#9a793b"
  gold-tint: "rgba(212, 175, 106, 0.08)"
  gold-tint-strong: "rgba(212, 175, 106, 0.16)"
  gold-bevel: "rgba(235, 206, 142, 0.65)"
  obsidian: "#09090b"
  obsidian-deep: "#050507"
  basalt: "#111114"
  graphite: "#18181c"
  graphite-hover: "#202026"
  os-surface-top: "#16161b"
  os-surface-bottom: "#0d0d10"
  os-titlebar-top: "#212127"
  os-titlebar-bottom: "#141418"
  soft-ui-top: "#1b1b20"
  soft-ui-bottom: "#101013"
  alabaster: "#f4efe6"
  stone: "#b2aaa0"
  stone-dim: "#8a8278"
  rule: "rgba(212, 175, 106, 0.22)"
  rule-strong: "rgba(212, 175, 106, 0.5)"
  rule-subtle: "rgba(244, 239, 230, 0.1)"
  danger: "#e2746a"
  success: "#6ec091"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.35rem, 4.3vw, 4.35rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  display-prism:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.95rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.1rem, 3.6vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline-prism:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.6rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.015em"
  title-prism:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
  mono-spec:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
  mono-micro:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  folio: "0px"
  prism-input: "12px"
  prism-tile: "14px"
  prism-frame: "18px"
  prism-plate: "20px"
  prism-vessel: "24px"
  prism-hero: "28px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  vessel: "40px"
  gutter: "48px"
  section: "112px"
components:
  button-primary-folio:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.folio}"
    padding: "16px 28px"
  button-primary-folio-hover:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.obsidian-deep}"
  button-secondary-folio:
    backgroundColor: "transparent"
    textColor: "{colors.alabaster}"
    typography: "{typography.label}"
    rounded: "{rounded.folio}"
    padding: "16px 24px"
  button-secondary-folio-hover:
    backgroundColor: "{colors.gold-tint}"
    textColor: "{colors.alabaster}"
  button-primary-prism:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-prism-hover:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.obsidian-deep}"
  button-secondary-prism:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.alabaster}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  chip-filter-folio:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.folio}"
    padding: "8px 16px"
  chip-filter-folio-active:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian-deep}"
  chip-filter-prism:
    backgroundColor: "transparent"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  chip-filter-prism-active:
    backgroundColor: "rgba(212, 175, 106, 0.15)"
    textColor: "{colors.gold-bright}"
  card-folio:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.alabaster}"
    rounded: "{rounded.folio}"
    padding: "28px"
  card-prism:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.alabaster}"
    rounded: "{rounded.prism-plate}"
    padding: "24px"
  input-folio:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.alabaster}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.folio}"
    padding: "12px 14px"
  input-prism:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.alabaster}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.prism-input}"
    padding: "12px 14px"
  header-folio:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.alabaster}"
    height: "72px"
    padding: "0px 48px"
  header-prism:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.alabaster}"
    rounded: "{rounded.prism-frame}"
    height: "68px"
    padding: "0px 24px"
  bridge-tab-folio:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.alabaster}"
    typography: "{typography.label}"
    rounded: "{rounded.folio}"
    padding: "18px 20px"
  bridge-tab-folio-active:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian-deep}"
---

# Design System: HAE Services

## Overview

**Creative North Star: "The Sovereign Collector's House"**

HAE Services presents a multidisciplinary publishing, brand identity, and software engineering house through one locked **Obsidian & Sovereign Gold** material language. Deep matte volcanic surfaces, brushed sovereign gold hairlines, and warm alabaster ink replace category-default dark agency clichés with museum-grade restraint. Artifacts lead every viewport: book monographs, interface systems, native devices, and brand stationery rest inside quiet mineral frames while conversion paths stay unmistakable for founders, authors, and enterprise decision-makers.

That single visual world ships across **twelve live-switchable editions** (`/`, `/prism`, `/atelier`, `/vault`, `/bento`, `/swiss`, `/glass`, `/bauhaus`, `/stack`, `/terminal`, `/os`, `/spatial`, plus the `/editions` master gallery) that share every Obsidian & Sovereign Gold color token, accessibility floor, and motion curve while interpreting the house across distinct visual styles, layouts, and interactive UX grammars. **Edition I — Editorial Folio (`/`)** interprets the house as an archival press monograph with architectural knife-edge `0px` corners and upright `Bodoni Moda` headlines; **Edition II — Sovereign Prism (`/prism`)** frames concentric rounded obsidian vessels around a real 6-face GPU 3D smoked amber-gold glass cube suspending the HAE emblem; Editions III through XII extend the identical obsidian-and-gold system across Panoramic Atelier, Enterprise Vault, Sovereign Bento, Swiss Modular Grid, Liquid Gold & Aurora Glassmorphism, Gold Neobrutal & Bauhaus, Sticky-Stacking Scrollytelling & Masonry, Interactive Command CLI, Studio OS Desktop Metaphor, and 3D Spatial Studio Desk.

The system explicitly rejects purple-to-indigo or cyan SaaS gradients, decorative gradient text on headings, uppercase eyebrow/kicker tags above headings, uniform 3-column icon-in-circle feature grids, emoji icons, italic display headers, and fabricated vanity hero counters.

**Key Characteristics:**
- One locked Obsidian & Sovereign Gold palette shared verbatim across Edition I (Editorial Folio) and Edition II (Sovereign Prism).
- Flat architectural mineral layering (`#050507`, `#09090b`, `#111114`, `#18181c`) separated by `1px` gold hairlines instead of outer drop shadows.
- Dual-edition geometric grammar: strict `0px` right-angled folio plates on `/` and concentric `12px`–`28px` monoliths with `9999px` pills on `/prism`.
- Editorial precision in type: upright roman `Bodoni Moda` (Edition I), tight modernist `Hanken Grotesk` (Edition II + all UI copy), and tabular `JetBrains Mono` strictly for plate codes and technical specifications.
- Restrained exponential ease-out motion (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle tactile press compression (`scale(0.97)`), and complete `prefers-reduced-motion` fallbacks.

## Colors

A dark mineral palette anchored in deep obsidian and smoked basalt, punctuated strictly by brushed sovereign gold and warm archival alabaster ink.

### Primary
- **Brushed Sovereign Gold** (`#d4af6a`): Primary interactive fill for conversion actions (`Start a Project Brief`, `Book a Discovery Call`, `Start Your Project`), active Edition I bridge/filter plates, iconography strokes, text selection fill, and key plate indices.
- **Warm Champagne Gold** (`#e6c785`): Interactive hover surface for solid gold actions, text input caret, `2px` keyboard `:focus-visible` outlines, hovered navigation links, active Prism chip labels, and the highlighted `Digital Software` span in Edition II's hero headline.
- **Antique Brass** (`#9a793b`): Quiet metallic metadata for secondary bridge numerals, discipline counters, and the resting custom scrollbar thumb.
- **Sovereign Gold Tint** (`rgba(212, 175, 106, 0.08)`): Low-opacity hover wash for transparent hairline secondary buttons and ghost utility triggers.

### Neutral
- **Deep Obsidian Void** (`#050507`): Deepest lacquer ground used for Edition I's sticky header, `.folio-void` bands, footer, photographic image wells, form inputs, and high-contrast ink inside solid gold buttons; serves as the outer page canvas and hero monolith backdrop in Edition II.
- **Matte Obsidian** (`#09090b`): Primary page ground for Edition I (`/` and `/works/[slug]`) and the core monolithic vessel surface inside Edition II (`/prism`).
- **Smoked Basalt** (`#111114`): Elevated architectural plate surface for showcase cards, capability specification sheets, method stages, operating commitments, Edition I's right opening specimen stage, and Edition II's floating header and footer vessels.
- **Honed Graphite** (`#18181c`): Tertiary dark mineral bar used exclusively for Edition I's opening specimen caption strip beneath the live preview plate.
- **Warm Alabaster** (`#f4efe6`): Primary high-contrast foreground ink for headings, active labels, form values, and focused button text.
- **Warm Stone** (`#b2aaa0`): Secondary foreground ink for narrative paragraphs, quiet navigation links, and unselected filter controls.
- **Muted Stone** (`#8a8278`): Tertiary ink for plate disclaimers, response commitments, input placeholders, stage indices, and legal footer lines.
- **Gold Architectural Hairline** (`rgba(212, 175, 106, 0.22)`): Primary `1px` boundary (`.hairline-gold`) framing sections, cards, inputs, headers, drawers, and Edition II vessels.
- **Subtle Alabaster Rule** (`rgba(244, 239, 230, 0.1)`): Quiet `1px` internal divider separating specification lists, card footers, mobile nav rows, and resting unselected controls.

### Semantic
- **Muted Coral Danger** (`#e2746a`): Inline form validation messages (`role="alert"`) inside the Commission Composer when required brief fields are incomplete or malformed.
- **Mineral Sage Success** (`#6ec091`): Confirmation feedback for clipboard copy actions (`Copied`, `Dossier Copied`) and the composed brief status header (`COMMISSION DOSSIER COMPOSED`).

### Named Rules
**The Sovereign Gold Restraint Rule.** Solid brushed gold (`#d4af6a`) is restricted to primary conversion actions, the single selected filter or bridge plate, and `1px` architectural boundaries so metallic accents stay under ~10% of any viewport and retain authority.

**The Mineral Layering Rule.** Surface hierarchy is constructed through four matte mineral steps (`#050507`, `#09090b`, `#111114`, `#18181c`) separated by `1px` hairlines rather than drop shadows, glowing cards, or grey washes.

**The Zero-AI-Gradient Rule.** Never apply violet, indigo, cyan, or decorative multi-stop gradients to backgrounds, cards, buttons, or heading text; the only permitted gradients in the entire system are Edition II's radial warm-gold hero skylight and smoked-glass 3D cube reflections.

## Typography

**Display Font:** `Bodoni Moda` with `Georgia, "Times New Roman", serif` fallback (Edition I — Editorial Folio); `Hanken Grotesk` with `system-ui, -apple-system, sans-serif` fallback (Edition II — Sovereign Prism).
**Body Font:** `Hanken Grotesk` (`400`, `500`, `600`, `700`) with `system-ui, -apple-system, sans-serif` fallback across both editions.
**Label/Mono Font:** `JetBrains Mono` (`400`, `500`) with `ui-monospace, SFMono-Regular, monospace` fallback strictly for technical indices and plate labels.

**Character:** Edition I contrasts upright, sculptural high-contrast roman serifs against clean neo-grotesque body copy to evoke a collector's monograph; Edition II tightens display voice into medium-to-semibold geometric sans for monolithic software clarity while keeping the exact same body and technical mono rhythm.

### Hierarchy
- **Display — Edition I** (regular `400`, `clamp(2.35rem, 4.3vw, 4.35rem)`, `1.04` line-height, `-0.025em` tracking): Hero statement on `/` and case study page H1 (`clamp(2.4rem, 4.6vw, 4.4rem)`). Always upright roman `Bodoni Moda`.
- **Display — Edition II** (semibold `600`, `clamp(2.1rem, 4.4vw, 3.95rem)`, `1.06` line-height, `-0.03em` tracking): Centered monolith hero headline on `/prism`, rendered in `Hanken Grotesk` with a single warm champagne gold (`#e6c785`) accent phrase.
- **Headline — Edition I** (regular `400`, `clamp(2.1rem, 3.6vw, 3.4rem)`, `1.08` line-height, `-0.02em` tracking): Section titles (`Selected Works`, `Seven Disciplines, One Specification`, `How Commissions Move`, `Begin a Commission`).
- **Headline — Edition II** (medium `500`, `clamp(1.75rem, 3vw, 2.6rem)`, `1.1` line-height, `-0.025em` tracking): Vessel section headers (`Selected Work`, `Seven Disciplines Under One Roof`, `Senior Delivery Architecture`) in `Hanken Grotesk`.
- **Title** (Edition I: `Bodoni Moda` `400`, `1.5rem`–`1.75rem`, `1.16` line-height; Edition II: `Hanken Grotesk` `500`, `1.25rem`–`1.5rem`, `1.2` line-height): Case study card titles, active discipline headers, process stage headings, and drawer headings.
- **Body** (`Hanken Grotesk` `400`, `1rem` / `16px`–`18px` lead and `0.875rem` / `14px` card/spec copy, `1.62`–`1.7` line-height): Editorial descriptions, discipline deliverables, and dossier narrative, constrained to `46ch`–`64ch` max line measure for executive scannability.
- **Label** (`Hanken Grotesk` `500`–`600`, `0.75rem`–`0.875rem`, `1.25` line-height): Navigation destinations, buttons, filter pills, edition switcher, and form field labels.
- **Mono Specification** (`JetBrains Mono` `400`–`500`, `0.6875rem`–`0.75rem` / `11px`–`12px`, `1.4` line-height, `tabular-nums`): Plate numbers (`PLATE 01`), Roman numerals (`I / VII`), stage counters (`STAGE 1 / 4`), specimen labels (`Illustrative Studio Specimen`), and architecture spec keys.

### Named Rules
**The Upright Roman Rule.** Every heading (`h1`–`h4`) enforces `font-style: normal`, `text-wrap: balance`, and `overflow-wrap: anywhere`; `Bodoni Moda` is loaded exclusively in upright style with zero italic headlines.

**The No-Eyebrow Rule.** Never place small uppercase kicker tags above section titles. Headlines carry their own architectural weight; mono labels appear solely as functional metadata inside plates, tabs, and specification tables.

**The Tabular Index Rule.** Every numeric counter, plate ID, Roman fraction, and selected-discipline tally uses `font-variant-numeric: tabular-nums` (`.tabular`) so interactive state changes never cause horizontal reflow.

## Layout

Both editions share a `1440px` maximum content container (`max-w-[1440px]`), `overflow-x: clip` horizontal safety from `320px` mobile through ultra-wide desktop, and responsive breakpoints at `640px` (`sm`), `768px` (`md`), `1024px` (`lg`), and `1280px` (`xl`).

- **Edition I — Editorial Folio (`/`, `/works/[slug]`):** Full-bleed horizontal bands alternate matte obsidian (`#09090b`) and gold-ruled deep obsidian voids (`.folio-void`, `#050507`) separated by generous `80px` mobile / `96px` tablet / `112px` desktop vertical padding (`py-20 sm:py-24 lg:py-28`) and `20px` / `32px` / `48px` horizontal page margins (`px-5 sm:px-8 lg:px-12`). The opening viewport (`min-h-[calc(100svh-72px)]`) splits asymmetrically (`1.03fr / 0.97fr` on `lg+`) between the statement slipcase and the live basalt specimen stage, anchored along the bottom edge by the full-width 7-column discipline bridge (`2 cols` mobile, `4 cols` tablet, `7 cols` desktop). Below, Selected Works flows on a 12-column asymmetric rhythm (`7/5`, `5/7`, `6/6`, `12` full-width split feature), followed by the 2-column Capability Ledger (`0.85fr / 1.15fr`), the 4-stage Method Rail (`1 -> 2 -> 4` columns), and the 2-column Commission workspace (`0.85fr / 1.15fr`).
- **Edition II — Sovereign Prism (`/prism`):** Floats discrete monolithic obsidian vessels (`#09090b`, `24px`–`28px` radius) over a recessed deep obsidian void (`#050507`) separated by tight `16px` vertical gaps (`mt-4`), `12px` / `20px` / `24px` outer gutters (`px-3 sm:px-5 lg:px-6`), and `20px` / `32px` / `40px` interior vessel padding (`p-5 sm:p-8 lg:p-10`). The hero monolith (`min-h-[calc(100svh-96px)]`) centers the 3D optical cube, headline, pill actions, and commitment bar above a bottom-docked 7-discipline pill bar, while Selected Work preserves the identical `7/5`, `5/7`, `6/6`, `12` asymmetric plate rhythm inside rounded vessels.
- **Scroll & Motion Cadence:** Lenis smooth wheel scrolling (`lerp: 0.1`, `duration: 1.1s`) drives GSAP `ScrollTrigger` plate reveals (`.reveal-plate`: subtle `18px` lift from `0.92` to `1` opacity over `720ms` `power3.out`, triggered once at `90%` viewport). Stage swaps animate with `specimenFade` (`280ms`, `translateY(6px) scale(0.985)` to resting using `cubic-bezier(0.16, 1, 0.3, 1)`). Under `prefers-reduced-motion: reduce`, Lenis, scroll transforms, hover zoom, press compression, and 3D cube motion disable cleanly in favor of `160ms` opacity fades and static isometric geometry.

## Elevation & Depth

This system is **flat architectural layering by default — zero outer drop shadows on UI cards, buttons, inputs, or vessels.** Depth is expressed strictly by stepping through matte mineral surfaces (`#050507` -> `#09090b` -> `#111114` -> `#18181c`) bounded by `1px` brushed gold (`rgba(212, 175, 106, 0.22)`) or subtle alabaster (`rgba(244, 239, 230, 0.1)`) hairlines.

### Optical Depth Exceptions
- **Sticky Navigation & Drawer Blur** (`backdrop-filter: blur(12px)` on headers; `rgba(5, 5, 7, 0.85)` + `backdrop-filter: blur(4px)` on modal scrim): Keeps persistent chrome legible while content scrolls underneath without adding drop shadows.
- **Prism Hero Ambient Skylight** (`radial-gradient(ellipse 48% 42% at 50% 28%, rgba(212, 175, 106, 0.16) 0%, rgba(120, 76, 24, 0.08) 40%, rgba(5, 5, 7, 0.98) 78%)`): Soft directional lighting inside Edition II's hero monolith illuminating the 3D glass prism.
- **3D Smoked-Glass Face Bevels** (`box-shadow: inset 0 0 24px rgba(212, 175, 106, 0.18), inset 0 1px 0 rgba(250, 232, 184, 0.5)`): Internal glass thickness and specular top rim exclusively on the six faces of `Prism3DCube`.
- **3D Prism Floor Caustic & Emblem Halo** (`filter: blur(14px)` radial amber caustic + `filter: drop-shadow(0 0 14px rgba(230, 199, 133, 0.55))`): Physical light transmission cast onto the obsidian stage floor and suspended alpha emblem inside the 3D cube.

### Named Rules
**The Single-Declaration Elevation Rule.** Every UI container declares depth once — through a tonal mineral step paired with a single crisp `1px` hairline border. Never combine a border stroke with a blurry outer box shadow or colored neon halo.

## Shapes

Shape language is the primary structural distinction between the two editions, while every browser chrome surface remains unified.

- **Edition I — Editorial Folio (Sharp Architectural Geometry, `0px` radius):** Zero border radius across every plate, button, filter chip, ledger tab, input, slide-over drawer, brand emblem frame, and scrollbar thumb. Right-angled hairlines and disciplined `16:10` / `16:9.2` specimen crops establish archival publishing precision.
- **Edition II — Sovereign Prism (Concentric Monolithic Curvature, `12px`–`28px` + `9999px` pills):** Zero sharp corners exist anywhere on `/prism`. Radii nest concentrically by container rank: outer hero monolith and desktop drawer left edge (`28px`), primary section vessels (`24px`), showcase cards and active discipline sheet (`20px`), floating header, image frames, stage cards, and brief panels (`18px`), operating commitment tiles (`16px`), discipline rail rows and inner spec boxes (`14px`), form inputs and call-window selectors (`12px`), and every button, edition switcher, filter chip, badge, dock item, and circular `PrismMark` emblem (`9999px` full pill).
- **Overlooked Browser Surfaces (Shared):** Custom `8px` scrollbar on deep obsidian track (`#050507`) with antique brass thumb (`#9a793b`, hover `#d4af6a`), solid brushed gold text selection (`#d4af6a` background, `#050507` text), champagne gold caret (`#e6c785`), and crisp `2px solid #e6c785` focus-visible rings offset by `3px`.

### Named Rules
**The Concentric Vessel Rule.** Inside Edition II, every nested surface steps down its corner radius (`28px` hero -> `24px` vessel -> `20px` plate -> `18px` frame -> `14px` tile -> `12px` input) and never mixes `0px` Edition I corners into rounded Prism compositions.

## Components

### Buttons
Decisive, tactile, zero-shadow actions anchored by brushed sovereign gold and subtle `scale(0.97)` active press compression (`.pressable`, `160ms` `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Shape:** Sharp architectural edges (`0px`) in Edition I; full capsule pills (`9999px`) in Edition II.
- **Primary:** Solid brushed gold (`#d4af6a`) fill with deep obsidian (`#050507`) `600`-weight label and inline `16px` Lucide arrow (`stroke-width: 1.75–1.85`), padded `16px 28px` (hero Folio), `14px 28px` (hero Prism), or `10px 20px` (header).
- **Hover / Focus / Active:** Hover shifts cleanly to champagne gold (`#e6c785`) over `180ms`; keyboard focus renders a `2px solid #e6c785` outline at `3px` offset; active press compresses gently to `scale(0.97)` (suppressed under reduced motion).
- **Secondary / Hairline Ghost:** Transparent (Folio) or deep obsidian `rgba(5, 5, 7, 0.85)` with backdrop blur (Prism), `1px` gold hairline (`rgba(212, 175, 106, 0.22)` or `45%` gold), warm alabaster (`#f4efe6`) `500`-weight text, shifting to `#d4af6a` / `#e6c785` border and `rgba(212, 175, 106, 0.08)` tint wash on hover.

### Chips
Quiet taxonomic filters and multi-discipline selectors that invert cleanly without bouncy animations.
- **Style (Edition I):** Sharp `0px` smoked-basalt (`#111114`) tiles with `1px` subtle alabaster or gold hairline, `8px 16px` padding, `12px`–`14px` `Hanken Grotesk`. Active state inverts to solid brushed gold (`#d4af6a`) with deep obsidian (`#050507`) semibold text.
- **Style (Edition II):** Full pill (`9999px`) transparent resting tabs (`8px 14px`–`16px`) shifting to a `1px` gold border, `rgba(212, 175, 106, 0.15)` gold wash, and champagne gold (`#e6c785`) semibold text when active (`aria-pressed="true"`). Static discipline tags sit on `#050507` with `11px` `JetBrains Mono`.

### Cards / Containers
Uncluttered dark mineral plates where curated artwork breathes without text overlays on photography.
- **Corner Style:** Sharp `0px` in Edition I; `20px` outer plate framing an `18px` inner image crop in Edition II (inside `24px` section vessels).
- **Background:** Smoked basalt (`#111114`) resting over matte obsidian (`#09090b`), with deep obsidian (`#050507`) wells behind every `16:10` specimen photograph.
- **Shadow Strategy:** Flat at rest (`box-shadow: none`); framed exclusively by `1px` `.hairline-gold` borders (brightening to `rgba(212, 175, 106, 0.55)` on Prism card hover). Fine-pointer hover gently scales only the clipped interior image to `1.035` over `620ms` (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Internal Padding:** `24px`–`28px` on standard cards (`36px` on full-width feature splits and `24px`–`44px` inside the Capability Ledger sheet). Slide-over `CaseStudyDrawer` spans up to `672px` (`max-w-2xl`) with sticky translucent header/footer bars and `28px` left corners in Prism mode.

### Inputs / Fields
Recessed dark obsidian entry fields designed for high-trust executive project briefs.
- **Style:** Deep obsidian (`#050507`) background, `1px` gold hairline (`rgba(212, 175, 106, 0.22)`), `12px 14px` internal padding, `14px` warm alabaster (`#f4efe6`) text, `#8a8278` placeholders, `0px` corners in Folio and `12px` corners in Prism.
- **Focus:** Border crisp-shifts to warm champagne gold (`#e6c785`) paired with champagne gold text caret (`caret-color: #e6c785`) and zero heavy outer glow rings.
- **Error / Confirmation:** Inline muted coral (`#e2746a`) messages tagged with `role="alert"` and `aria-invalid="true"` directly below offending inputs; successful composition transitions into a mineral-sage (`#6ec091`) status dossier with one-click `mailto:` launch and clipboard copy.

### Navigation
Single-row sticky headers housing brand mark, four quiet destinations (`Works`, `Disciplines`, `Method`, `Commission`), live edition switcher, and one solid gold action.
- **Edition I (`Header`):** Full-bleed `72px` sticky bar (`rgba(5, 5, 7, 0.95)` + `backdrop-filter: blur(12px)`) anchored by a bottom `1px` gold hairline, sharp `32px` gold-framed `BrandMark`, `Bodoni Moda` wordmark, sharp `Folio | Prism` switcher, and `Book a Discovery Call` button.
- **Edition II (`PrismHeader`):** Floating `68px` `18px`-rounded translucent basalt pill dock (`rgba(17, 17, 20, 0.9)` + `blur(12px)`, `top: 12px`) with circular `32px` `PrismMark`, `Hanken Grotesk` semibold wordmark, rounded-full `Folio | Prism` switcher (`bg-gold/15` active pill), and pill `Start a Project` button.
- **Mobile Treatment:** Below `768px`, nav links, full-width edition switcher, and primary CTA collapse into an Escape-dismissible drawer controlled by a `40px × 40px` hairline button (`0px` in Folio, `9999px` in Prism).

### Signature Components
- **7-Discipline Interactive Bridge & Live Specimen Stage (Edition I):** Full-width 7-column `role="tablist"` rail anchored at the foot of the first viewport (`I eBooks` through `VII Graphic Design`), supporting click and Left/Right arrow-key roving focus. Selecting a cell inverts it to solid gold (`#d4af6a` / `#050507`) and live-swaps the right basalt specimen plate with `280ms` exponential ease-out motion.
- **Interactive 3D Smoked Amber-Gold Glass Logo Cube (Edition II):** Real 6-face GPU-accelerated CSS 3D crystal cube (`perspective: 950px`, `transform-style: preserve-3d`, `164px` mobile / `192px` desktop) enclosing two orthogonal suspended planes of the transparent golden HAE emblem above an interior champagne-gold pedestal and blurred amber floor caustic. Orbits smoothly (`0.28deg/frame`) with cursor-damped isometric tilt (`lerp 0.055`) and locks to a still isometric pose (`rotateX(-13deg) rotateY(-26deg)`) under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep brushed sovereign gold (`#d4af6a`) below ~10% of any screen, reserving solid gold fills strictly for primary actions and the single active tab or filter.
- **Do** separate dark surfaces using the locked four-step mineral scale (`#050507`, `#09090b`, `#111114`, `#18181c`) paired with `1px` gold (`rgba(212, 175, 106, 0.22)`) or alabaster (`rgba(244, 239, 230, 0.1)`) hairlines.
- **Do** keep every corner in Edition I (`/` and `/works/[slug]`) strictly `0px` and every container in Edition II (`/prism`) strictly concentric (`28px` -> `24px` -> `20px` -> `18px` -> `14px` -> `12px`, with `9999px` pills for controls).
- **Do** set all headings (`h1`–`h4`) in upright roman style (`font-style: normal`, `text-wrap: balance`) and apply `tabular-nums` (`.tabular`) to all plate IDs, Roman fractions, and counters.
- **Do** use crisp, uniform-stroke SVG icons (`16px`–`20px`, `stroke-width: 1.5–1.85`) and label every illustrative showcase piece transparently as `Illustrative Studio Specimen`.
- **Do** gate hover image zooms behind `@media (hover: hover) and (pointer: fine)` and honor `prefers-reduced-motion: reduce` across Lenis, GSAP scroll reveals, press transforms, and the 3D Prism cube.

### Don't:
- **Don't** introduce purple, indigo, cyan, or multi-stop AI-cliché gradients anywhere on backgrounds, buttons, badges, or headings.
- **Don't** place uppercase eyebrow/kicker tags above section headings or stack 3 identical icon-in-circle service cards.
- **Don't** apply outer drop shadows, glowing hover halos, or ghost-card double elevation to cards, buttons, or vessels.
- **Don't** mix Edition I sharp `0px` corners with Edition II rounded vessels on the same view, or apply italic styling to `Bodoni Moda` headers.
- **Don't** use emojis as UI icons or fabricate client metrics, press logos, or placeholder testimonials.
- **Don't** animate interactive controls from `scale(0)` or use bouncy spring physics; stick to `cubic-bezier(0.16, 1, 0.3, 1)` under `280ms` for UI state transitions.
