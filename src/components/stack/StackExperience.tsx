"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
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
  { href: "#story-stack", label: "Sticky Stack" },
  { href: "#masonry-gallery", label: "Masonry Gallery" },
  { href: "#method", label: "Method" },
  { href: "#commission", label: "Commission" },
];

const MASONRY_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[16/10]",
  "aspect-[4/3]",
  "aspect-[5/6]",
  "aspect-[16/11]",
  "aspect-[3/4]",
  "aspect-[16/9]",
];

export function StackExperience() {
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["ebooks", "websites"]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
        {/* Scroll Progress Gold Hairline */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 z-50 h-[2px] bg-gold transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <EditionShellHeader
          active="stack"
          editionSubtitle="Scrollytelling Stack · Masonry"
          navItems={NAV_ITEMS}
          ctaLabel="Commission"
          onCtaClick={() => scrollToCommission()}
          styleVariant="pill"
        />

        <main className="mx-auto max-w-[1440px] px-3 pt-4 pb-16 sm:px-5 lg:px-6">
          {/* NARRATIVE SCROLLYTELLING HERO */}
          <section className="rounded-[28px] border hairline-gold bg-obsidian px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border hairline-gold bg-obsidian-deep p-2">
                    <img
                      src="/images/client-logo-alpha.png"
                      alt="HAE Services emblem"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="font-mono text-xs text-gold">
                    {STUDIO_PROFILE.brandName} · Seven Chapters in Motion
                  </span>
                </div>

                <h1 className="mt-7 font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.025em] text-alabaster">
                  Scroll through seven disciplines stacked into one{" "}
                  <span className="text-gold-bright">single-house craft.</span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-stone">
                  Each chapter below locks into view as you descend — from
                  clothbound eBooks and architectural websites to custom web
                  apps, native mobile products, technical SEO, brand suites, and
                  exhibition print.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#story-stack"
                    className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                  >
                    <span>Begin Stacked Folio</span>
                    <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToCommission()}
                    className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border hairline-gold bg-basalt px-6 py-3.5 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
                  >
                    <span>Start Brief Directly</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              <div className="rounded-[22px] border hairline-gold bg-basalt p-6">
                <div className="flex items-center justify-between border-b border-rule-subtle pb-3">
                  <span className="font-mono text-xs text-gold">
                    CHAPTER SEQUENCE
                  </span>
                  <span className="font-mono text-xs text-stone-dim tabular">
                    01 → 07
                  </span>
                </div>
                <ol className="mt-4 space-y-2.5">
                  {CASE_STUDIES.map((study, idx) => (
                    <li
                      key={study.slug}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <a
                        href={`#stack-card-${idx + 1}`}
                        className="truncate font-medium text-alabaster transition-colors hover:text-gold-bright"
                      >
                        <span className="mr-2.5 font-mono text-xs text-gold tabular">
                          0{idx + 1}
                        </span>
                        {study.title}
                      </a>
                      <span className="shrink-0 font-mono text-[11px] text-stone-dim">
                        {getDisciplineById(study.primaryDiscipline).shortLabel}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* STICKY-STACKING CASE STUDY DECK */}
          <section
            id="story-stack"
            aria-labelledby="stack-heading"
            className="mt-10 scroll-mt-24"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-6">
              <div>
                <h2
                  id="stack-heading"
                  className="font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.06] text-alabaster"
                >
                  Sticky-Stacking Case Dossiers
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm text-stone">
                  {STUDIO_PROFILE.illustrativeNotice}
                </p>
              </div>
              <span className="font-mono text-xs text-gold tabular">
                Scroll to stack plates 01–07
              </span>
            </div>

            <div className="space-y-6 pb-8">
              {CASE_STUDIES.map((study, idx) => {
                const disc = getDisciplineById(study.primaryDiscipline);
                const stickyTop = 86 + idx * 14;
                return (
                  <article
                    key={study.slug}
                    id={`stack-card-${idx + 1}`}
                    style={{ top: `${stickyTop}px` }}
                    className="sticky rounded-[26px] border hairline-gold bg-basalt p-5 sm:p-8 lg:p-10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule-subtle pb-4">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-gold px-3 py-1 font-mono text-xs font-semibold text-obsidian-deep tabular">
                          {study.plateNumber}
                        </span>
                        <span className="font-mono text-xs text-gold-bright">
                          {disc.title}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-stone-dim">
                        {study.specimenLabel}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
                      <button
                        type="button"
                        onClick={() => setDrawerStudy(study)}
                        className="specimen-card block w-full cursor-pointer overflow-hidden rounded-[18px] border hairline-gold bg-obsidian-deep text-left"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={study.image}
                            alt={study.imageAlt}
                            className="specimen-image h-full w-full object-cover"
                          />
                        </div>
                      </button>

                      <div>
                        <p className="font-mono text-xs text-gold">
                          {study.clientDescriptor}
                        </p>
                        <h3 className="mt-2 font-display text-2xl leading-[1.12] text-alabaster sm:text-3xl">
                          {study.title}
                        </h3>
                        <p className="mt-3 text-sm leading-[1.68] text-stone">
                          {study.headline}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-rule-subtle pt-4">
                          {study.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs text-alabaster/90 sm:text-sm"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                                strokeWidth={1.75}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setDrawerStudy(study)}
                            className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:text-sm"
                          >
                            <span>Read Full Case Story</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                          </button>
                          <button
                            type="button"
                            onClick={() => scrollToCommission(study.disciplines)}
                            className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border hairline-gold bg-obsidian-deep px-4 py-2.5 text-xs font-medium text-alabaster hover:border-gold sm:text-sm"
                          >
                            <span>Commission Similar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* MASONRY VISUAL GALLERY GRID */}
          <section
            id="masonry-gallery"
            aria-labelledby="masonry-heading"
            className="mt-12 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-6 sm:p-9 lg:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule-subtle pb-6">
              <div>
                <h2
                  id="masonry-heading"
                  className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.08] text-alabaster"
                >
                  Visual Masonry Archive
                </h2>
                <p className="mt-2 max-w-[54ch] text-sm text-stone">
                  Variable-ratio visual plates arranged with zero wasted negative
                  space — tap any tile to inspect architecture specifications.
                </p>
              </div>
              <span className="font-mono text-xs text-gold">
                Variable Ratio · 3 Columns
              </span>
            </div>

            <div className="mt-7 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={`masonry-${study.slug}`}
                  className="specimen-card break-inside-avoid overflow-hidden rounded-[20px] border hairline-gold bg-basalt transition-colors hover:border-gold"
                >
                  <button
                    type="button"
                    onClick={() => setDrawerStudy(study)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <div
                      className={`${MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length]} w-full overflow-hidden bg-obsidian-deep`}
                    >
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        className="specimen-image h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-gold tabular">
                          {study.plateNumber}
                        </span>
                        <span className="font-mono text-[11px] text-stone-dim">
                          {getDisciplineById(study.primaryDiscipline).shortLabel}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl text-alabaster">
                        {study.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-[1.6] text-stone">
                        {study.summary}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* PROCESS & DISCIPLINE STRIP */}
          <section
            id="method"
            aria-labelledby="stack-method-heading"
            className="mt-4 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-6 sm:p-9 lg:p-10"
          >
            <h2
              id="stack-method-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.7rem)] text-alabaster"
            >
              How Commissions Move
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.numeral}
                  className="rounded-[18px] border hairline-gold bg-basalt p-5"
                >
                  <span className="font-mono text-xs text-gold tabular">
                    STAGE {stage.numeral} / IV
                  </span>
                  <h3 className="mt-2 font-display text-xl text-alabaster">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.65] text-stone">
                    {stage.description}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-gold-bright">
                    {stage.artifact}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-rule-subtle pt-5">
              {DISCIPLINES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => scrollToCommission([d.id])}
                  className="pressable cursor-pointer rounded-full border hairline-gold bg-obsidian-deep px-4 py-1.5 text-xs font-medium text-gold-bright hover:bg-gold hover:text-obsidian-deep"
                >
                  {d.code} · {d.title}
                </button>
              ))}
            </div>
          </section>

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
