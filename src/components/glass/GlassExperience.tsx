"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Layers, SlidersHorizontal } from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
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
  { href: "#aurora", label: "Showcase" },
  { href: "#works", label: "Glass Works" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#commission", label: "Commission" },
];

export function GlassExperience() {
  const [surfaceMode, setSurfaceMode] = useState<"liquid" | "soft">("liquid");
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>("web-apps");
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["web-apps", "branding"]);

  const selectedDisciplineObj = getDisciplineById(activeDiscipline);
  const linkedCase =
    CASE_STUDIES.find((c) => c.slug === selectedDisciplineObj.featuredCaseSlug) ??
    CASE_STUDIES[0];

  const vesselClass =
    surfaceMode === "liquid"
      ? "liquid-glass border hairline-gold"
      : "soft-ui-gold";

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SmoothScrollProvider>
      <div id="top" className="aurora-gold-mesh min-h-screen text-alabaster">
        <EditionShellHeader
          active="glass"
          editionSubtitle="Liquid Gold · Aurora"
          navItems={NAV_ITEMS}
          ctaLabel="Commission"
          onCtaClick={() => scrollToCommission()}
          styleVariant="glass"
        />

        <main className="mx-auto max-w-[1440px] px-3 pt-5 pb-16 sm:px-5 lg:px-6">
          {/* HERO — LIQUID GLASS & GOLDEN AURORA ON PITCH BLACK */}
          <section
            id="aurora"
            className={`${vesselClass} rounded-[28px] p-6 sm:p-10 lg:p-14`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule-subtle pb-6">
              <div className="flex items-center gap-3">
                <div className="soft-ui-gold flex h-12 w-12 items-center justify-center rounded-full p-2">
                  <img
                    src="/images/client-logo-alpha.png"
                    alt="HAE Services emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-alabaster">
                    {STUDIO_PROFILE.brandName}
                  </p>
                  <p className="font-mono text-[11px] text-gold">
                    Liquid Glass · Golden Aurora · Soft UI Evolution
                  </p>
                </div>
              </div>

              {/* Tactile High-Contrast Surface Toggle */}
              <div
                role="group"
                aria-label="Toggle surface depth style"
                className="inline-flex items-center gap-1 rounded-full border hairline-gold bg-obsidian-deep/85 p-1"
              >
                <button
                  type="button"
                  onClick={() => setSurfaceMode("liquid")}
                  aria-pressed={surfaceMode === "liquid"}
                  className={`pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    surfaceMode === "liquid"
                      ? "bg-gold text-obsidian-deep"
                      : "text-stone hover:text-alabaster"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Liquid Glass</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSurfaceMode("soft")}
                  aria-pressed={surfaceMode === "soft"}
                  className={`pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    surfaceMode === "soft"
                      ? "bg-gold text-obsidian-deep"
                      : "text-stone hover:text-alabaster"
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Soft Tactile UI</span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
              <div>
                <h1 className="font-sans text-[clamp(2.25rem,4.4vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-alabaster">
                  Luminous obsidian depth for{" "}
                  <span className="text-gold-bright">
                    flagship digital houses.
                  </span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-stone">
                  Frosted smoked-obsidian panes, restrained warm champagne-gold
                  aurora ambience, and WCAG-verified high-contrast tactile
                  controls showcasing all seven HAE Services disciplines.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToCommission([activeDiscipline])}
                    className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                  >
                    <span>Start a Project Brief</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerStudy(linkedCase)}
                    className="soft-ui-gold pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-medium text-alabaster"
                  >
                    <span>Inspect {selectedDisciplineObj.shortLabel} Plate</span>
                  </button>
                </div>

                {/* Tactile Soft-UI 7-Discipline Chips */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {DISCIPLINES.map((disc) => {
                    const active = disc.id === activeDiscipline;
                    return (
                      <button
                        key={disc.id}
                        type="button"
                        onClick={() => setActiveDiscipline(disc.id)}
                        aria-pressed={active}
                        className={`pressable cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                          active
                            ? "border border-gold bg-gold text-obsidian-deep"
                            : "soft-ui-gold text-stone hover:text-alabaster"
                        }`}
                      >
                        {disc.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Floating Frosted Specimen Vessel */}
              <div className={`${vesselClass} rounded-[24px] p-5 sm:p-6`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-gold tabular">
                    {linkedCase.plateNumber} · {selectedDisciplineObj.shortLabel}
                  </span>
                  <span className="rounded-full border border-rule-subtle bg-obsidian-deep/80 px-2.5 py-0.5 font-mono text-[11px] text-stone-dim">
                    {linkedCase.specimenLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerStudy(linkedCase)}
                  className="specimen-card mt-4 block w-full cursor-pointer overflow-hidden rounded-[18px] border hairline-gold bg-obsidian-deep text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      key={linkedCase.slug}
                      src={linkedCase.image}
                      alt={linkedCase.imageAlt}
                      className="specimen-image specimen-stage-enter h-full w-full object-cover"
                    />
                  </div>
                </button>

                <h2 className="mt-4 font-sans text-xl font-semibold text-alabaster">
                  {linkedCase.title}
                </h2>
                <p className="mt-1.5 text-sm leading-[1.6] text-stone">
                  {selectedDisciplineObj.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                  <span className="font-mono text-xs text-gold-bright">
                    {selectedDisciplineObj.engagementNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerStudy(linkedCase)}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-alabaster hover:text-gold-bright"
                  >
                    <span>Open Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* FROSTED GLASS SPECIMEN ARCHIVE */}
          <section
            id="works"
            aria-labelledby="glass-works-heading"
            className="mt-5 scroll-mt-24"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-5">
              <div>
                <h2
                  id="glass-works-heading"
                  className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-semibold tracking-[-0.025em] text-alabaster"
                >
                  Translucent Case Study Gallery
                </h2>
                <p className="mt-1.5 max-w-[58ch] text-sm text-stone">
                  {STUDIO_PROFILE.illustrativeNotice}
                </p>
              </div>
              <span className="font-mono text-xs text-gold tabular">
                {CASE_STUDIES.length} Curated Specimens
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.slug}
                  className={`${vesselClass} specimen-card flex flex-col justify-between rounded-[24px] p-5 transition-colors hover:border-gold ${
                    idx % 3 === 0 ? "md:col-span-7" : "md:col-span-5"
                  } ${idx === 6 ? "md:col-span-12" : ""}`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setDrawerStudy(study)}
                      className="block w-full cursor-pointer overflow-hidden rounded-[16px] border border-rule-subtle bg-obsidian-deep text-left"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={study.image}
                          alt={study.imageAlt}
                          className="specimen-image h-full w-full object-cover"
                        />
                      </div>
                    </button>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-gold tabular">
                        {study.plateNumber}
                      </span>
                      <span className="font-mono text-[11px] text-stone-dim">
                        {study.specimenLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-sans text-xl font-semibold text-alabaster">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-stone">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {study.disciplines.map((id) => (
                        <span
                          key={id}
                          className="soft-ui-gold rounded-full px-3 py-1 font-mono text-[11px] text-gold-bright"
                        >
                          {getDisciplineById(id).shortLabel}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerStudy(study)}
                      className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                    >
                      <span>View Dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* TACTILE SOFT-UI DISCIPLINES & PROCESS */}
          <section
            id="disciplines"
            aria-labelledby="glass-disc-heading"
            className={`${vesselClass} mt-5 scroll-mt-24 rounded-[28px] p-6 sm:p-9 lg:p-10`}
          >
            <h2
              id="glass-disc-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-semibold tracking-[-0.025em] text-alabaster"
            >
              Multidisciplinary Execution Standards
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.numeral}
                  className="soft-ui-gold rounded-[20px] p-5"
                >
                  <span className="font-mono text-xs text-gold tabular">
                    STAGE {stage.numeral} / IV
                  </span>
                  <h3 className="mt-2 font-sans text-lg font-semibold text-alabaster">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.65] text-stone">
                    {stage.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-gold-bright">
                    <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>{stage.artifact}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-5 overflow-hidden rounded-[28px] border hairline-gold">
            <CommissionComposer
              preselectedDisciplines={preselected}
              variant="prism"
            />
          </div>
        </main>

        <CaseStudyDrawer
          study={drawerStudy}
          onClose={() => setDrawerStudy(null)}
          onCommissionSimilar={(discs) => scrollToCommission(discs)}
          variant="prism"
        />
      </div>
    </SmoothScrollProvider>
  );
}
