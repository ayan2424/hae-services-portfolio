"use client";

import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  DISCIPLINES,
  STUDIO_PROFILE,
  getCaseStudyBySlug,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface OpeningFolioProps {
  activeDisciplineId: DisciplineId;
  onSelectDiscipline: (id: DisciplineId) => void;
  onInspectCase: (study: CaseStudy) => void;
  onStartBrief: (disciplineId?: DisciplineId) => void;
}

export function OpeningFolio({
  activeDisciplineId,
  onSelectDiscipline,
  onInspectCase,
  onStartBrief,
}: OpeningFolioProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeDiscipline = getDisciplineById(activeDisciplineId);
  const activeStudy = getCaseStudyBySlug(activeDiscipline.featuredCaseSlug);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % DISCIPLINES.length
        : (index - 1 + DISCIPLINES.length) % DISCIPLINES.length;
    onSelectDiscipline(DISCIPLINES[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="top"
      aria-label="HAE Services Opening Folio"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between bg-obsidian"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)]">
        {/* Left Obsidian Slipcase Plate */}
        <div className="flex flex-col justify-between border-b hairline-gold px-5 py-8 sm:px-8 sm:py-10 lg:border-r lg:border-b-0 lg:px-12 lg:py-10">
          <div className="max-w-[38rem]">
            <h1 className="font-display text-[clamp(2.35rem,4.3vw,4.35rem)] font-normal leading-[1.04] tracking-[-0.025em] text-alabaster">
              One house for publishing, brand, and software.
            </h1>

            <p className="mt-5 max-w-[49ch] text-base leading-[1.62] text-stone sm:text-lg">
              HAE Services unites editorial eBook publishing, brand identity,
              graphic design, flagship websites, custom web applications, native
              mobile apps, and technical SEO under a single senior standard —
              built for founders, authors, and enterprise teams.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={() => onStartBrief(activeDisciplineId)}
                className="pressable inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap bg-gold px-7 py-4 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
              >
                <span>Start a Project Brief</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <a
                href="#works"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap border hairline-gold bg-transparent px-6 py-4 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
              >
                <span>Explore Selected Works</span>
                <ArrowRight className="h-4 w-4 text-gold" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule-subtle pt-5 text-xs text-stone-dim sm:text-sm">
            <span>{STUDIO_PROFILE.availabilityNote}</span>
            <span className="font-mono text-xs text-gold-muted tabular">
              7 DISCIPLINES · ONE HOUSE
            </span>
          </div>
        </div>

        {/* Right Basalt Specimen Stage */}
        <div className="flex flex-col justify-between bg-basalt px-5 py-7 sm:px-8 sm:py-8 lg:px-12 lg:py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule-subtle pb-3">
            <span className="font-mono text-xs text-gold tabular">
              {activeStudy.plateNumber} — {activeDiscipline.title}
            </span>
            <span className="font-mono text-[11px] text-stone-dim">
              {activeStudy.specimenLabel}
            </span>
          </div>

          <div
            key={activeStudy.slug}
            role="tabpanel"
            id={`specimen-panel-${activeDiscipline.id}`}
            aria-labelledby={`discipline-tab-${activeDiscipline.id}`}
            className="specimen-stage-enter my-4 flex flex-1 flex-col justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => onInspectCase(activeStudy)}
              className="specimen-card group relative block w-full cursor-pointer overflow-hidden border hairline-gold bg-obsidian-deep text-left focus-visible:outline-gold-bright"
              aria-label={`Inspect ${activeStudy.title} case study dossier`}
            >
              <div className="aspect-[16/9.2] w-full overflow-hidden bg-obsidian-deep">
                <img
                  src={activeStudy.image}
                  alt={activeStudy.imageAlt}
                  className="specimen-image h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t hairline-gold bg-graphite px-4 py-3 sm:px-5">
                <div className="min-w-0 pr-3">
                  <div className="truncate font-display text-lg font-medium text-alabaster sm:text-xl">
                    {activeStudy.title}
                  </div>
                  <div className="truncate text-xs text-stone">
                    {activeStudy.clientDescriptor}
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-gold transition-colors group-hover:text-gold-bright sm:text-sm">
                  <span>Inspect Dossier</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </button>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <p className="max-w-[54ch] text-sm leading-[1.6] text-stone">
                {activeStudy.headline}
              </p>
              <button
                type="button"
                onClick={() => onStartBrief(activeDisciplineId)}
                className="pressable shrink-0 cursor-pointer self-start whitespace-nowrap border hairline-gold px-4 py-2 text-xs font-semibold text-gold hover:border-gold hover:bg-gold-tint sm:self-end"
              >
                Inquire on {activeDiscipline.shortLabel}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-rule-subtle pt-3.5 text-xs text-stone-dim">
            <span>Select any discipline on the bridge below to swap specimen</span>
            <span className="font-mono tabular text-stone">
              {activeDiscipline.code} / VII
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 7-Discipline Interactive Bridge */}
      <div className="border-t border-b hairline-gold bg-obsidian-deep">
        <div
          role="tablist"
          aria-label="HAE Services seven core disciplines"
          className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
        >
          {DISCIPLINES.map((discipline, idx) => {
            const isActive = discipline.id === activeDisciplineId;
            return (
              <button
                key={discipline.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`discipline-tab-${discipline.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`specimen-panel-${discipline.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectDiscipline(discipline.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`pressable relative flex cursor-pointer flex-col justify-between gap-1.5 border-r border-b border-rule-subtle px-4 py-4 text-left last:col-span-2 sm:last:col-span-2 lg:border-b-0 lg:px-5 lg:py-4.5 lg:last:col-span-1 ${
                  isActive
                    ? "bg-gold text-obsidian-deep"
                    : "bg-obsidian-deep text-alabaster hover:bg-basalt"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular ${
                    isActive ? "text-obsidian-deep/75" : "text-gold-muted"
                  }`}
                >
                  {discipline.code}
                </span>
                <span className="whitespace-nowrap text-sm font-semibold tracking-[-0.01em]">
                  {discipline.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
