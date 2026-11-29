"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { EditionSwitcher } from "@/components/EditionSwitcher";
import { AtelierHero } from "./AtelierHero";
import { DisciplineLedger } from "@/components/DisciplineLedger";
import { MethodSection } from "@/components/MethodSection";
import { CommissionComposer } from "@/components/CommissionComposer";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { Footer } from "@/components/Footer";
import {
  CASE_STUDIES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

const ATELIER_NAV = [
  { href: "#works", label: "Index" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#method", label: "Method" },
  { href: "#commission", label: "Commission" },
];

export function AtelierExperience() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [inspectedStudy, setInspectedStudy] = useState<CaseStudy | null>(null);
  const [briefDisciplines, setBriefDisciplines] = useState<DisciplineId[]>([
    "branding",
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) {
      setBriefDisciplines(disciplines);
    }
    setInspectedStudy(null);
    const el = document.getElementById("commission");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-obsidian text-alabaster">
      {/* Minimal Horlogerie Header */}
      <header className="sticky top-0 z-40 border-b hairline-gold bg-obsidian-deep/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/atelier"
            className="flex shrink-0 items-center gap-3 text-alabaster"
            aria-label="HAE Services — Sovereign Atelier Edition"
          >
            <BrandMark className="h-9 w-9" />
            <span className="font-display text-lg font-medium tracking-[0.04em] whitespace-nowrap sm:text-xl">
              {STUDIO_PROFILE.brandName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {ATELIER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-stone transition-colors hover:text-gold-bright"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <EditionSwitcher active="atelier" shape="sharp" />
            <button
              type="button"
              onClick={() => scrollToCommission()}
              className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <button
            type="button"
            data-tour="mobile-menu-trigger"
            onClick={() =>
              setMobileOpen((o) => {
                const next = !o;
                if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
                return next;
              })
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center border hairline-gold bg-basalt text-alabaster md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t hairline-gold bg-obsidian-deep px-5 py-5 md:hidden">
            <EditionSwitcher
              active="atelier"
              shape="sharp"
              mobile
              onNavigate={() => setMobileOpen(false)}
            />
            <nav className="mt-3 flex flex-col gap-1">
              {ATELIER_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-rule-subtle py-2.5 text-sm font-medium text-alabaster"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                scrollToCommission();
              }}
              className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </header>

      <main>
        <AtelierHero
          onInspectCase={setInspectedStudy}
          onStartBrief={(id) => scrollToCommission(id ? [id] : undefined)}
        />

        {/* Atelier Interactive Index & Live Plate Preview */}
        <section
          id="works"
          aria-labelledby="atelier-works-heading"
          className="scroll-mt-24 border-t hairline-gold bg-obsidian py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-6 border-b hairline-gold pb-10 lg:grid-cols-2 lg:items-end">
              <h2
                id="atelier-works-heading"
                className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster"
              >
                Curated Atelier Archive
              </h2>
              <p className="max-w-[56ch] text-sm leading-[1.65] text-stone lg:justify-self-end">
                {STUDIO_PROFILE.illustrativeNotice}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
              {/* Interactive Typographic Archive Ledger */}
              <div className="divide-y divide-rule-subtle border-t border-b hairline-gold">
                {CASE_STUDIES.map((study) => {
                  const isCurrent = study.slug === activeWork.slug;
                  const primary = getDisciplineById(study.primaryDiscipline);
                  return (
                    <button
                      key={study.slug}
                      type="button"
                      onMouseEnter={() => setActiveWork(study)}
                      onFocus={() => setActiveWork(study)}
                      onClick={() => onInspectOrSelect(study)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-5 text-left transition-colors sm:px-5 ${
                        isCurrent
                          ? "bg-basalt text-alabaster"
                          : "bg-transparent text-stone hover:bg-basalt/50 hover:text-alabaster"
                      }`}
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-xs text-gold tabular">
                          {study.plateNumber}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-display text-xl font-normal sm:text-2xl">
                            {study.title}
                          </div>
                          <div className="mt-0.5 text-xs text-stone-dim">
                            {study.clientDescriptor}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden border hairline-gold bg-obsidian-deep px-2.5 py-1 font-mono text-[11px] text-gold-bright sm:inline-block">
                          {primary.shortLabel}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-colors ${
                            isCurrent
                              ? "text-gold"
                              : "text-stone-dim group-hover:text-gold"
                          }`}
                          strokeWidth={1.75}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sticky Preview Specimen */}
              <div
                key={activeWork.slug}
                className="specimen-stage-enter border hairline-gold bg-basalt lg:sticky lg:top-24"
              >
                <button
                  type="button"
                  onClick={() => setInspectedStudy(activeWork)}
                  className="specimen-card block w-full cursor-pointer overflow-hidden bg-obsidian-deep text-left"
                  aria-label={`Inspect ${activeWork.title}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={activeWork.image}
                      alt={activeWork.imageAlt}
                      className="specimen-image h-full w-full object-cover"
                    />
                  </div>
                </button>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-gold tabular">
                      {activeWork.plateNumber}
                    </span>
                    <span className="text-stone-dim">
                      {activeWork.specimenLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-normal text-alabaster">
                    {activeWork.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-stone">
                    {activeWork.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {activeWork.disciplines.map((dId) => (
                        <span
                          key={dId}
                          className="border border-rule-subtle bg-obsidian px-2.5 py-1 font-mono text-[11px] text-stone"
                        >
                          {getDisciplineById(dId).shortLabel}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setInspectedStudy(activeWork)}
                      className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-gold px-4 py-2 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                    >
                      <span>Open Full Dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DisciplineLedger
          onInspectCase={setInspectedStudy}
          onCommissionDiscipline={(id) => scrollToCommission([id])}
        />

        <MethodSection />

        <CommissionComposer preselectedDisciplines={briefDisciplines} />
      </main>

      <Footer />

      <CaseStudyDrawer
        study={inspectedStudy}
        onClose={() => setInspectedStudy(null)}
        onCommissionSimilar={(disciplines) => scrollToCommission(disciplines)}
      />
    </div>
  );

  function onInspectOrSelect(study: CaseStudy) {
    setActiveWork(study);
    setInspectedStudy(study);
  }
}
