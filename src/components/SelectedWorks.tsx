"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  DISCIPLINES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface SelectedWorksProps {
  onInspectCase: (study: CaseStudy) => void;
}

type FilterValue = "all" | DisciplineId;

export function SelectedWorks({ onInspectCase }: SelectedWorksProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleStudies =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (study) =>
            study.primaryDiscipline === filter ||
            study.disciplines.includes(filter)
        );

  const getSpanClass = (index: number, total: number) => {
    if (total === 1) return "lg:col-span-12";
    if (total === 2) return index === 0 ? "lg:col-span-7" : "lg:col-span-5";
    const pattern = [
      "lg:col-span-7",
      "lg:col-span-5",
      "lg:col-span-5",
      "lg:col-span-7",
      "lg:col-span-6",
      "lg:col-span-6",
      "lg:col-span-12",
    ];
    return pattern[index % pattern.length];
  };

  return (
    <section
      id="works"
      aria-labelledby="selected-works-heading"
      className="scroll-mt-24 bg-obsidian py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b hairline-gold pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <h2
              id="selected-works-heading"
              className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster"
            >
              Selected Works
            </h2>
          </div>
          <p className="max-w-[58ch] text-sm leading-[1.65] text-stone sm:text-base lg:justify-self-end">
            {STUDIO_PROFILE.illustrativeNotice}
          </p>
        </div>

        {/* Discipline Filter Bar */}
        <div
          role="group"
          aria-label="Filter case studies by discipline"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={`pressable cursor-pointer whitespace-nowrap border px-4 py-2 text-xs font-semibold sm:text-sm ${
              filter === "all"
                ? "border-gold bg-gold text-obsidian-deep"
                : "hairline-gold bg-basalt text-stone hover:border-gold hover:text-alabaster"
            }`}
          >
            All Disciplines ({CASE_STUDIES.length})
          </button>

          {DISCIPLINES.map((discipline) => {
            const active = filter === discipline.id;
            return (
              <button
                key={discipline.id}
                type="button"
                onClick={() => setFilter(discipline.id)}
                aria-pressed={active}
                className={`pressable cursor-pointer whitespace-nowrap border px-4 py-2 text-xs font-medium sm:text-sm ${
                  active
                    ? "border-gold bg-gold text-obsidian-deep font-semibold"
                    : "border-rule-subtle bg-basalt text-stone hover:border-gold hover:text-alabaster"
                }`}
              >
                {discipline.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Folio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {visibleStudies.map((study, index) => {
            const spanClass = getSpanClass(index, visibleStudies.length);
            const isFullWidth = spanClass === "lg:col-span-12";
            const primary = getDisciplineById(study.primaryDiscipline);

            return (
              <article
                key={study.slug}
                className={`specimen-card reveal-plate group flex flex-col border hairline-gold bg-basalt ${spanClass} ${
                  isFullWidth
                    ? "lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
                    : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => onInspectCase(study)}
                  className="block w-full cursor-pointer overflow-hidden bg-obsidian-deep text-left focus-visible:outline-gold-bright"
                  aria-label={`Open full case study for ${study.title}`}
                >
                  <div
                    className={`w-full overflow-hidden bg-obsidian-deep ${
                      isFullWidth ? "aspect-[16/10] lg:h-full" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      loading="lazy"
                      className="specimen-image h-full w-full object-cover"
                    />
                  </div>
                </button>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isFullWidth ? "lg:border-l lg:hairline-gold lg:p-9" : "border-t hairline-gold"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-gold tabular">
                        {study.plateNumber} · {primary.shortLabel}
                      </span>
                      <span className="font-mono text-[11px] text-stone-dim">
                        {study.specimenLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-normal leading-[1.16] tracking-[-0.015em] text-alabaster sm:text-[1.75rem]">
                      <button
                        type="button"
                        onClick={() => onInspectCase(study)}
                        className="cursor-pointer text-left transition-colors duration-200 hover:text-gold-bright"
                      >
                        {study.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-[1.65] text-stone">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-4">
                    <div className="flex flex-wrap gap-2">
                      {study.disciplines.map((dId) => (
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
                      onClick={() => onInspectCase(study)}
                      className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-gold hover:text-gold-bright"
                    >
                      <span>Inspect Dossier</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
