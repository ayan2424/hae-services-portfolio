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
  { href: "#index", label: "01 Index" },
  { href: "#specimens", label: "02 Archive" },
  { href: "#capabilities", label: "03 Matrix" },
  { href: "#commission", label: "04 Brief" },
];

export function SwissExperience() {
  const [selectedSlug, setSelectedSlug] = useState(CASE_STUDIES[0].slug);
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["websites", "seo"]);

  const activePlate =
    CASE_STUDIES.find((c) => c.slug === selectedSlug) ?? CASE_STUDIES[0];

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen bg-obsidian text-alabaster">
        <EditionShellHeader
          active="swiss"
          editionSubtitle="Swiss Modular · Exposed Grid"
          navItems={NAV_ITEMS}
          ctaLabel="Commission"
          onCtaClick={() => scrollToCommission()}
          styleVariant="sharp"
        />

        <main>
          {/* 01 — EXAGGERATED MINIMALISM / TYPOGRAPHIC-FIRST HERO ON EXPOSED WIREFRAME GRID */}
          <section
            id="index"
            className="border-b hairline-gold bg-obsidian-deep"
          >
            <div className="mx-auto max-w-[1440px] border-x hairline-gold">
              <div className="grid grid-cols-1 border-b hairline-gold lg:grid-cols-12">
                <div className="flex items-center justify-between gap-4 border-b hairline-gold px-5 py-4 sm:px-8 lg:col-span-3 lg:border-r lg:border-b-0">
                  <span className="font-mono text-xs text-gold tabular">
                    SECTION 01 / 04
                  </span>
                  <span className="font-mono text-[11px] text-stone-dim">
                    SWISS GRID · 12 COL
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:col-span-9">
                  <span className="font-mono text-xs text-stone">
                    {STUDIO_PROFILE.positioningLine}
                  </span>
                  <span className="hidden font-mono text-xs text-gold sm:inline">
                    {STUDIO_PROFILE.availabilityNote}
                  </span>
                </div>
              </div>

              <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
                <h1 className="font-sans text-[clamp(3rem,8.4vw,7.4rem)] font-bold leading-[0.94] tracking-[-0.045em] text-alabaster uppercase">
                  HAE SERVICES
                  <span className="block text-gold">PRECISION CRAFT.</span>
                </h1>

                <div className="mt-10 grid grid-cols-1 border-t hairline-gold pt-8 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 shrink-0 border hairline-gold bg-obsidian p-1.5">
                        <img
                          src="/images/client-logo-alpha.png"
                          alt="HAE Services emblem"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <p className="text-base leading-[1.6] text-stone">
                        Structured multidisciplinary execution across eBooks,
                        websites, web apps, native mobile apps, technical SEO,
                        brand identity, and graphic design.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 lg:col-span-7 lg:mt-0 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => scrollToCommission()}
                      className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-7 py-4 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                    >
                      <span>Initiate Technical Brief</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                    <a
                      href="#specimens"
                      className="pressable inline-flex items-center gap-2 whitespace-nowrap border hairline-gold bg-obsidian px-6 py-4 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
                    >
                      <span>Inspect Index (07)</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Exposed Wireframe 7-Discipline Rail */}
              <div className="grid grid-cols-2 border-t hairline-gold sm:grid-cols-4 lg:grid-cols-7">
                {DISCIPLINES.map((disc, index) => (
                  <button
                    key={disc.id}
                    type="button"
                    onClick={() => scrollToCommission([disc.id])}
                    className={`group cursor-pointer border-b hairline-gold p-4 text-left transition-colors hover:bg-gold hover:text-obsidian-deep lg:border-b-0 ${
                      index < 6 ? "border-r hairline-gold" : ""
                    }`}
                  >
                    <span className="block font-mono text-[11px] text-gold tabular group-hover:text-obsidian-deep">
                      0{index + 1}
                    </span>
                    <span className="mt-2 block text-sm font-semibold">
                      {disc.shortLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 02 — EXPOSED WIREFRAME ARCHIVE TABLE WITH LIVE STAGE */}
          <section
            id="specimens"
            aria-labelledby="swiss-archive-heading"
            className="scroll-mt-24 border-b hairline-gold bg-obsidian"
          >
            <div className="mx-auto max-w-[1440px] border-x hairline-gold">
              <div className="grid grid-cols-1 border-b hairline-gold lg:grid-cols-12">
                <div className="border-b hairline-gold px-5 py-6 sm:px-8 lg:col-span-4 lg:border-r lg:border-b-0">
                  <span className="font-mono text-xs text-gold tabular">
                    SECTION 02 / 04
                  </span>
                  <h2
                    id="swiss-archive-heading"
                    className="mt-2 font-sans text-3xl font-bold tracking-[-0.03em] text-alabaster"
                  >
                    Specimen Archive
                  </h2>
                </div>
                <div className="flex items-center px-5 py-6 sm:px-8 lg:col-span-8">
                  <p className="max-w-[60ch] text-sm leading-[1.65] text-stone">
                    {STUDIO_PROFILE.illustrativeNotice}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Mathematical Ledger */}
                <div className="divide-y divide-rule-subtle border-b hairline-gold lg:col-span-7 lg:border-r lg:border-b-0">
                  {CASE_STUDIES.map((study) => {
                    const isActive = study.slug === activePlate.slug;
                    return (
                      <div
                        key={study.slug}
                        onMouseEnter={() => setSelectedSlug(study.slug)}
                        className={`grid grid-cols-1 gap-3 px-5 py-5 transition-colors sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:items-center sm:px-8 ${
                          isActive ? "bg-basalt" : "bg-obsidian hover:bg-basalt/60"
                        }`}
                      >
                        <span className="font-mono text-xs text-gold tabular">
                          {study.plateNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedSlug(study.slug)}
                          className="cursor-pointer text-left"
                        >
                          <span className="block font-sans text-lg font-semibold text-alabaster">
                            {study.title}
                          </span>
                          <span className="mt-1 block text-xs text-stone">
                            {study.clientDescriptor} ·{" "}
                            {study.disciplines
                              .map((id) => getDisciplineById(id).shortLabel)
                              .join(" / ")}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDrawerStudy(study)}
                          className={`pressable inline-flex w-fit cursor-pointer items-center gap-1.5 whitespace-nowrap border px-3.5 py-2 text-xs font-semibold ${
                            isActive
                              ? "border-gold bg-gold text-obsidian-deep"
                              : "hairline-gold bg-obsidian-deep text-gold hover:border-gold"
                          }`}
                        >
                          <span>Dossier</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Right Pinned Swiss Specimen Plate */}
                <div className="flex flex-col justify-between bg-obsidian-deep p-5 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b hairline-gold pb-3">
                      <span className="font-mono text-xs text-gold tabular">
                        ACTIVE {activePlate.plateNumber}
                      </span>
                      <span className="font-mono text-[11px] text-stone-dim">
                        {activePlate.specimenLabel}
                      </span>
                    </div>

                    <div className="mt-5 overflow-hidden border hairline-gold bg-basalt">
                      <div className="aspect-[16/10] w-full">
                        <img
                          key={activePlate.slug}
                          src={activePlate.image}
                          alt={activePlate.imageAlt}
                          className="specimen-stage-enter h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <h3 className="mt-5 font-sans text-2xl font-bold tracking-[-0.02em] text-alabaster">
                      {activePlate.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-stone">
                      {activePlate.headline}
                    </p>

                    <dl className="mt-5 divide-y divide-rule-subtle border-y hairline-gold">
                      {activePlate.architectureSpecs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between gap-4 py-2.5 text-xs"
                        >
                          <dt className="font-mono text-stone-dim">{spec.label}</dt>
                          <dd className="text-right font-medium text-alabaster">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDrawerStudy(activePlate)}
                    className="pressable mt-6 flex w-full cursor-pointer items-center justify-center gap-2 bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                  >
                    <span>Open Full Architecture Dossier</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 03 — MATHEMATICAL CAPABILITY SPECIFICATION MATRIX */}
          <section
            id="capabilities"
            aria-labelledby="swiss-cap-heading"
            className="scroll-mt-24 border-b hairline-gold bg-obsidian-deep"
          >
            <div className="mx-auto max-w-[1440px] border-x hairline-gold">
              <div className="border-b hairline-gold px-5 py-8 sm:px-8 lg:px-12">
                <span className="font-mono text-xs text-gold tabular">
                  SECTION 03 / 04 · SPECIFICATION MATRIX
                </span>
                <h2
                  id="swiss-cap-heading"
                  className="mt-2 font-sans text-3xl font-bold tracking-[-0.03em] text-alabaster sm:text-4xl"
                >
                  Seven Disciplines &amp; Delivery Protocol
                </h2>
              </div>

              <div className="grid grid-cols-1 divide-y divide-rule-subtle md:grid-cols-2 md:divide-y-0">
                {DISCIPLINES.map((disc, idx) => (
                  <div
                    key={disc.id}
                    className={`border-b hairline-gold p-6 sm:p-8 ${
                      idx % 2 === 0 ? "md:border-r hairline-gold" : ""
                    } ${idx === 6 ? "md:col-span-2 md:border-r-0" : ""}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-gold tabular">
                        0{idx + 1} · {disc.shortLabel.toUpperCase()}
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToCommission([disc.id])}
                        className="cursor-pointer font-mono text-xs text-gold-bright hover:underline"
                      >
                        Commission →
                      </button>
                    </div>
                    <h3 className="mt-3 font-sans text-xl font-bold text-alabaster">
                      {disc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-stone">
                      {disc.summary}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {disc.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-alabaster/90"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                            strokeWidth={1.8}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STAGES.map((stage, idx) => (
                  <div
                    key={stage.numeral}
                    className={`p-6 ${
                      idx < 3 ? "border-b hairline-gold lg:border-r lg:border-b-0" : ""
                    }`}
                  >
                    <span className="font-mono text-xs text-gold tabular">
                      PHASE 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-sans text-base font-bold text-alabaster">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.6] text-stone">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 — COMMISSION */}
          <CommissionComposer
            preselectedDisciplines={preselected}
            variant="folio"
          />
        </main>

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
