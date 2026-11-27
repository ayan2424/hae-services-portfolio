"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import {
  CASE_STUDIES,
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#construct", label: "Construct" },
  { href: "#works", label: "Works" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#commission", label: "Commission" },
];

export function BauhausExperience() {
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>([
    "branding",
    "graphic-design",
  ]);
  const [filter, setFilter] = useState<DisciplineId | "all">("all");

  const visibleWorks =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.disciplines.includes(filter));

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
        <EditionShellHeader
          active="bauhaus"
          editionSubtitle="Neobrutal · Bauhaus"
          navItems={NAV_ITEMS}
          ctaLabel="Commission Now"
          onCtaClick={() => scrollToCommission()}
          styleVariant="brutal"
        />

        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12">
          {/* CONSTRUCTIVIST HERO COMPOSITION */}
          <section
            id="construct"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Left Bold Statement Block */}
            <div className="brutal-gold flex flex-col justify-between border-2 border-gold bg-obsidian p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-gold pb-4">
                  <span className="bg-gold px-3 py-1 font-mono text-xs font-bold text-obsidian-deep uppercase">
                    HAE SERVICES · CONSTRUCT 2026
                  </span>
                  <span className="font-mono text-xs text-gold tabular">
                    07 DISCIPLINES / 01 HOUSE
                  </span>
                </div>

                <h1 className="mt-7 font-sans text-[clamp(2.5rem,5.4vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-alabaster uppercase">
                  BOLD FORM.
                  <span className="mt-1 inline-block bg-gold px-2.5 text-obsidian-deep">
                    BUILT TO LEAD.
                  </span>
                </h1>

                <p className="mt-6 max-w-[52ch] text-base leading-[1.6] text-stone">
                  Unmistakable digital architecture and print craft — eBooks,
                  websites, web apps, native apps, technical SEO, brand
                  identity, and graphic design delivered without soft agency
                  compromise.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToCommission()}
                  className="pressable brutal-gold-sm inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-obsidian-deep bg-gold px-7 py-4 text-sm font-bold text-obsidian-deep uppercase hover:bg-gold-bright"
                >
                  <span>Build Your Brief</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
                <a
                  href="#works"
                  className="pressable brutal-gold-sm inline-flex items-center gap-2 whitespace-nowrap border-2 border-gold bg-basalt px-6 py-4 text-sm font-bold text-alabaster uppercase hover:bg-gold hover:text-obsidian-deep"
                >
                  <span>Inspect 7 Plates</span>
                </a>
              </div>
            </div>

            {/* Right Precision Bauhaus Constructivist Geometric Composition + Client Logo */}
            <div className="brutal-gold flex flex-col justify-between border-2 border-gold bg-basalt p-6 lg:col-span-5">
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-2 border-gold bg-obsidian-deep">
                {/* Pure Geometric Bauhaus SVG Composition — Circle, Triangle, Axis */}
                <svg
                  viewBox="0 0 400 300"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                >
                  <line
                    x1="0"
                    y1="260"
                    x2="400"
                    y2="40"
                    stroke="var(--color-gold)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="200"
                    cy="150"
                    r="102"
                    fill="var(--color-basalt)"
                    stroke="var(--color-gold)"
                    strokeWidth="3"
                  />
                  <polygon
                    points="26,274 116,120 206,274"
                    fill="var(--color-gold-tint-strong)"
                    stroke="var(--color-gold)"
                    strokeWidth="2"
                  />
                  <rect
                    x="278"
                    y="24"
                    width="96"
                    height="96"
                    fill="var(--color-gold)"
                  />
                  <rect
                    x="294"
                    y="40"
                    width="64"
                    height="64"
                    fill="var(--color-obsidian-deep)"
                  />
                </svg>

                <div className="relative z-10 flex h-36 w-36 items-center justify-center border-2 border-gold bg-obsidian-deep/95 p-4 brutal-gold-sm">
                  <img
                    src="/images/client-logo-alpha.png"
                    alt="HAE Services geometric emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="border-2 border-gold bg-gold p-3.5 text-obsidian-deep">
                  <span className="block font-mono text-[11px] font-bold uppercase">
                    Direct Desk
                  </span>
                  <a
                    href={`mailto:${STUDIO_PROFILE.email}`}
                    className="mt-1 block break-all text-xs font-bold underline"
                  >
                    {STUDIO_PROFILE.email}
                  </a>
                </div>
                <div className="border-2 border-gold bg-obsidian p-3.5 text-alabaster">
                  <span className="block font-mono text-[11px] text-gold uppercase">
                    Turnaround
                  </span>
                  <p className="mt-1 text-xs font-semibold">
                    {STUDIO_PROFILE.responseCommitment}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* HARD-BORDER FILTER BAR & ASYMMETRIC WORKS */}
          <section
            id="works"
            aria-labelledby="bauhaus-works-heading"
            className="mt-12 scroll-mt-24"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-gold pb-5">
              <div>
                <h2
                  id="bauhaus-works-heading"
                  className="font-sans text-[clamp(2rem,3.6vw,3.2rem)] font-bold tracking-[-0.03em] text-alabaster uppercase"
                >
                  Curated Specimen Blocks
                </h2>
                <p className="mt-2 max-w-[58ch] text-sm text-stone">
                  {STUDIO_PROFILE.illustrativeNotice}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  aria-pressed={filter === "all"}
                  className={`pressable cursor-pointer border-2 px-3.5 py-2 font-mono text-xs font-bold uppercase ${
                    filter === "all"
                      ? "border-gold bg-gold text-obsidian-deep"
                      : "border-gold bg-obsidian text-alabaster hover:bg-basalt"
                  }`}
                >
                  ALL ({CASE_STUDIES.length})
                </button>
                {DISCIPLINES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setFilter(d.id)}
                    aria-pressed={filter === d.id}
                    className={`pressable cursor-pointer border-2 px-3.5 py-2 font-mono text-xs font-bold uppercase ${
                      filter === d.id
                        ? "border-gold bg-gold text-obsidian-deep"
                        : "border-rule-strong bg-obsidian text-stone hover:border-gold hover:text-alabaster"
                    }`}
                  >
                    {d.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
              {visibleWorks.map((study, idx) => {
                const inverted = idx === 1 || idx === 4;
                return (
                  <article
                    key={study.slug}
                    className={`brutal-gold flex flex-col justify-between border-2 border-gold p-5 ${
                      inverted
                        ? "bg-gold text-obsidian-deep"
                        : "bg-obsidian text-alabaster"
                    } ${idx % 3 === 0 ? "md:col-span-7" : "md:col-span-5"} ${
                      idx === 6 ? "md:col-span-12" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3">
                        <span
                          className={`font-mono text-xs font-bold tabular ${
                            inverted ? "text-obsidian-deep" : "text-gold"
                          }`}
                        >
                          {study.plateNumber}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            inverted ? "text-obsidian-deep/80" : "text-stone-dim"
                          }`}
                        >
                          {study.specimenLabel}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDrawerStudy(study)}
                        className="specimen-card block w-full cursor-pointer overflow-hidden border-2 border-obsidian-deep bg-obsidian-deep text-left"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={study.image}
                            alt={study.imageAlt}
                            className="specimen-image h-full w-full object-cover"
                          />
                        </div>
                      </button>

                      <h3 className="mt-5 font-sans text-2xl font-bold tracking-[-0.02em] uppercase">
                        {study.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-[1.6] ${
                          inverted ? "text-obsidian-deep/85" : "text-stone"
                        }`}
                      >
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-current/20 pt-4">
                      <span className="font-mono text-xs font-bold uppercase">
                        {study.disciplines
                          .map((id) => getDisciplineById(id).shortLabel)
                          .join(" + ")}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDrawerStudy(study)}
                        className={`pressable inline-flex cursor-pointer items-center gap-1.5 border-2 px-4 py-2 text-xs font-bold uppercase ${
                          inverted
                            ? "border-obsidian-deep bg-obsidian-deep text-gold hover:bg-basalt"
                            : "border-gold bg-gold text-obsidian-deep hover:bg-gold-bright"
                        }`}
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 7 DISCIPLINES & 4 STAGES CONSTRUCTIVIST GRID */}
          <section
            id="disciplines"
            aria-labelledby="bauhaus-disc-heading"
            className="mt-14 scroll-mt-24"
          >
            <h2
              id="bauhaus-disc-heading"
              className="border-b-2 border-gold pb-4 font-sans text-[clamp(2rem,3.6vw,3.2rem)] font-bold tracking-[-0.03em] text-alabaster uppercase"
            >
              Seven Disciplines · Zero Compromise
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DISCIPLINES.map((disc, idx) => (
                <div
                  key={disc.id}
                  className={`brutal-gold-sm flex flex-col justify-between border-2 border-gold bg-obsidian p-6 ${
                    idx === 6 ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="bg-gold px-2.5 py-0.5 font-mono text-xs font-bold text-obsidian-deep tabular">
                        {disc.code}
                      </span>
                      <span className="font-mono text-xs text-stone-dim">
                        {disc.shortLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-sans text-xl font-bold text-alabaster uppercase">
                      {disc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-stone">
                      {disc.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-alabaster/90">
                      {disc.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToCommission([disc.id])}
                    className="pressable mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 border-2 border-gold bg-basalt px-4 py-2 text-xs font-bold text-gold uppercase hover:bg-gold hover:text-obsidian-deep"
                  >
                    <span>Select Discipline</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage, idx) => (
                <div
                  key={stage.numeral}
                  className="border-2 border-gold bg-basalt p-5"
                >
                  <span className="font-mono text-xs font-bold text-gold tabular">
                    STEP 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-bold text-alabaster uppercase">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.6] text-stone">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <div className="mt-10 border-t-2 border-gold">
          <CommissionComposer
            preselectedDisciplines={preselected}
            variant="folio"
          />
        </div>

        <Footer />

        <CaseStudyDrawer
          study={drawerStudy}
          onClose={() => setDrawerStudy(null)}
          onCommissionSimilar={(discs) => scrollToCommission(discs)}
          variant="folio"
        />
      </div>
    </SmoothScrollProvider>
  );
}
