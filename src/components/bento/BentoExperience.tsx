"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import {
  CASE_STUDIES,
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  STUDIO_STANDARDS,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#bento-grid", label: "Overview" },
  { href: "#works", label: "Works" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#commission", label: "Commission" },
];

export function BentoExperience() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId | "all">("all");
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["websites", "web-apps"]);
  const [copied, setCopied] = useState(false);

  const featuredStudy = CASE_STUDIES[featuredIndex];
  const filteredStudies =
    activeDiscipline === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.disciplines.includes(activeDiscipline));

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
        <EditionShellHeader
          active="bento"
          editionSubtitle="Sovereign Bento"
          navItems={NAV_ITEMS}
          ctaLabel="Start Brief"
          onCtaClick={() => scrollToCommission()}
          styleVariant="pill"
        />

        <main className="mx-auto max-w-[1440px] px-3 pt-4 pb-16 sm:px-5 lg:px-6">
          {/* HERO BENTO MATRIX — Asymmetric Japanese Lunchbox Grid */}
          <section
            id="bento-grid"
            aria-label="HAE Services Sovereign Bento Overview"
            className="grid grid-cols-1 gap-4 md:grid-cols-12"
          >
            {/* Cell 1: Monumental Positioning Statement (7 cols, 2 rows) */}
            <div className="flex flex-col justify-between rounded-[28px] border hairline-gold bg-obsidian p-6 sm:p-9 lg:p-11 md:col-span-7 md:row-span-2">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border hairline-gold bg-obsidian-deep p-2">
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
                        {STUDIO_PROFILE.availabilityNote}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border hairline-gold bg-basalt px-3 py-1 font-mono text-[11px] text-stone">
                    Seven Disciplines · One House
                  </span>
                </div>

                <h1 className="mt-8 font-sans text-[clamp(2.15rem,4.1vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-alabaster">
                  Publishing, brand architecture &amp; custom software —
                  <span className="text-gold-bright"> modular by design.</span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-[1.65] text-stone">
                  One senior team executing eBooks, flagship websites, multi-tenant web
                  applications, native iOS &amp; Android apps, technical SEO, brand
                  identity systems, and editorial graphic design under one specification.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToCommission()}
                  className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                >
                  <span>Start a Commission Brief</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <a
                  href="#works"
                  className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border hairline-gold bg-basalt px-6 py-3.5 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
                >
                  <span>Explore 7 Specimens</span>
                </a>
              </div>
            </div>

            {/* Cell 2: Live Interactive Featured Specimen Cell (5 cols) */}
            <div className="flex flex-col justify-between rounded-[28px] border hairline-gold bg-basalt p-5 sm:p-6 md:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-gold tabular">
                  {featuredStudy.plateNumber} ·{" "}
                  {getDisciplineById(featuredStudy.primaryDiscipline).shortLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous specimen"
                    onClick={() =>
                      setFeaturedIndex(
                        (i) => (i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length
                      )
                    }
                    className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-alabaster hover:border-gold hover:text-gold-bright"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next specimen"
                    onClick={() =>
                      setFeaturedIndex((i) => (i + 1) % CASE_STUDIES.length)
                    }
                    className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-alabaster hover:border-gold hover:text-gold-bright"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDrawerStudy(featuredStudy)}
                className="specimen-card group mt-4 block w-full cursor-pointer overflow-hidden rounded-[18px] border hairline-gold bg-obsidian-deep text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    key={featuredStudy.slug}
                    src={featuredStudy.image}
                    alt={featuredStudy.imageAlt}
                    className="specimen-image specimen-stage-enter h-full w-full object-cover"
                  />
                </div>
              </button>

              <div className="mt-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate font-sans text-lg font-semibold text-alabaster">
                    {featuredStudy.title}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-stone">
                    {featuredStudy.specimenLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerStudy(featuredStudy)}
                  className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border hairline-gold bg-obsidian px-3.5 py-2 text-xs font-semibold text-gold hover:border-gold hover:bg-gold-tint"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Cell 3: Direct Executive Desk + Assurance Mini-Grid (5 cols) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-5">
              <div className="flex flex-col justify-between rounded-[24px] border hairline-gold bg-obsidian p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-gold">
                    Direct Studio Desk
                  </span>
                  <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.6} />
                </div>
                <div className="mt-4">
                  <a
                    href={`mailto:${STUDIO_PROFILE.email}`}
                    className="block break-all text-sm font-semibold text-alabaster hover:text-gold-bright"
                  >
                    {STUDIO_PROFILE.email}
                  </a>
                  <p className="mt-1 text-xs text-stone-dim">
                    {STUDIO_PROFILE.responseCommitment}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pressable mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border hairline-gold bg-basalt px-3 py-1.5 text-xs font-medium text-gold-bright hover:border-gold"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-[24px] border hairline-gold bg-basalt p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-gold">
                    Ownership Policy
                  </span>
                  <Layers className="h-4 w-4 text-gold" strokeWidth={1.6} />
                </div>
                <p className="mt-3 text-sm font-medium leading-[1.5] text-alabaster">
                  Full source code, vector brand masters, and validated EPUB/print files belong strictly to you.
                </p>
                <span className="mt-3 font-mono text-[11px] text-stone-dim">
                  Zero template lock-in
                </span>
              </div>
            </div>

            {/* Cell 4: Full-Width 7-Discipline Quick Bento Strip (12 cols) */}
            <div className="rounded-[24px] border hairline-gold bg-obsidian p-4 sm:p-5 md:col-span-12">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-gold">
                  Filter Bento Portfolio by Discipline
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDiscipline("all")}
                    aria-pressed={activeDiscipline === "all"}
                    className={`pressable cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold ${
                      activeDiscipline === "all"
                        ? "border-gold bg-gold text-obsidian-deep"
                        : "border-rule-subtle bg-basalt text-stone hover:border-gold hover:text-alabaster"
                    }`}
                  >
                    All Works ({CASE_STUDIES.length})
                  </button>
                  {DISCIPLINES.map((d) => {
                    const active = activeDiscipline === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setActiveDiscipline(d.id)}
                        aria-pressed={active}
                        className={`pressable cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium ${
                          active
                            ? "border-gold bg-gold/15 text-gold-bright font-semibold"
                            : "border-rule-subtle bg-basalt text-stone hover:border-gold hover:text-alabaster"
                        }`}
                      >
                        {d.code} · {d.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* BENTO CASE STUDIES GRID */}
          <section
            id="works"
            aria-labelledby="bento-works-heading"
            className="mt-4 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule-subtle pb-6">
              <div>
                <h2
                  id="bento-works-heading"
                  className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
                >
                  Selected Bento Specimens
                </h2>
                <p className="mt-2 max-w-[58ch] text-sm leading-[1.6] text-stone">
                  {STUDIO_PROFILE.illustrativeNotice}
                </p>
              </div>
              <span className="font-mono text-xs text-gold tabular">
                Showing {filteredStudies.length} of {CASE_STUDIES.length} plates
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-12">
              {filteredStudies.map((study, idx) => {
                const spanClass =
                  idx === 0
                    ? "md:col-span-7"
                    : idx === 1
                      ? "md:col-span-5"
                      : idx === 2
                        ? "md:col-span-5"
                        : idx === 3
                          ? "md:col-span-7"
                          : idx === 6
                            ? "md:col-span-12"
                            : "md:col-span-6";
                const isWideBanner = idx === 6 && filteredStudies.length === 7;
                return (
                  <article
                    key={study.slug}
                    className={`specimen-card flex flex-col justify-between rounded-[22px] border hairline-gold bg-basalt p-5 transition-colors hover:border-gold ${spanClass}`}
                  >
                    <div
                      className={
                        isWideBanner
                          ? "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center"
                          : ""
                      }
                    >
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

                      <div className={isWideBanner ? "" : "mt-5"}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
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
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {study.disciplines.map((id) => (
                              <span
                                key={id}
                                className="rounded-full border border-rule-subtle bg-obsidian-deep px-2.5 py-1 font-mono text-[11px] text-gold-bright"
                              >
                                {getDisciplineById(id).shortLabel}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setDrawerStudy(study)}
                            className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold/15 px-3.5 py-1.5 text-xs font-semibold text-gold-bright hover:bg-gold hover:text-obsidian-deep"
                          >
                            <span>Open Dossier</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 7-DISCIPLINE BENTO MATRIX & PROCESS */}
          <section
            id="disciplines"
            aria-labelledby="bento-disciplines-heading"
            className="mt-4 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule-subtle pb-6">
              <h2
                id="bento-disciplines-heading"
                className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
              >
                Seven Disciplines in One Architecture
              </h2>
              <span className="font-mono text-xs text-stone-dim">
                Click any module to pre-select it in your brief
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-12">
              {DISCIPLINES.map((disc, idx) => (
                <div
                  key={disc.id}
                  className={`flex flex-col justify-between rounded-[20px] border hairline-gold bg-basalt p-6 ${
                    idx === 0 || idx === 3
                      ? "md:col-span-6"
                      : idx === 6
                        ? "md:col-span-12"
                        : "md:col-span-6 lg:col-span-4"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-gold tabular">
                        {disc.code} / VII
                      </span>
                      <span className="rounded-full border border-rule-subtle bg-obsidian-deep px-2.5 py-0.5 font-mono text-[11px] text-stone">
                        {disc.shortLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-sans text-xl font-semibold text-alabaster">
                      {disc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.6] text-stone">
                      {disc.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-rule-subtle pt-3.5 text-xs text-alabaster/90">
                      {disc.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                            strokeWidth={1.8}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 pt-2">
                    <span className="text-xs text-stone-dim">
                      {disc.engagementNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToCommission([disc.id])}
                      className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border hairline-gold bg-obsidian px-3 py-1.5 text-xs font-semibold text-gold hover:border-gold hover:bg-gold hover:text-obsidian-deep"
                    >
                      <span>Select</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 4-Stage Process & Operating Commitments Bento */}
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.numeral}
                  className="rounded-[18px] border border-rule-subtle bg-obsidian-deep p-5"
                >
                  <span className="font-mono text-xs text-gold tabular">
                    STAGE {stage.numeral} / IV
                  </span>
                  <h3 className="mt-2 font-sans text-base font-semibold text-alabaster">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.6] text-stone">
                    {stage.description}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-gold-bright">
                    {stage.artifact}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STUDIO_STANDARDS.map((std) => (
                <div
                  key={std.title}
                  className="rounded-[16px] border hairline-gold bg-basalt p-4"
                >
                  <p className="text-xs font-semibold text-gold-bright">
                    {std.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-[1.55] text-stone">
                    {std.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ROUNDED COMMISSION VESSEL */}
          <div className="mt-4 overflow-hidden rounded-[28px] border hairline-gold">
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
