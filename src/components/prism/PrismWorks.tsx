"use client";

import { ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  DISCIPLINES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface PrismWorksProps {
  filter: "all" | DisciplineId;
  onFilterChange: (next: "all" | DisciplineId) => void;
  onInspectCase: (study: CaseStudy) => void;
}

export function PrismWorks({
  filter,
  onFilterChange,
  onInspectCase,
}: PrismWorksProps) {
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
      aria-labelledby="prism-works-heading"
      className="scroll-mt-24 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
    >
      <div className="rounded-[24px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10">
        {/* Framed Vessel Header + Pill Tabs */}
        <div className="flex flex-col gap-5 border-b border-rule-subtle pb-7 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2
              id="prism-works-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
            >
              Selected Work
            </h2>
            <p className="mt-1.5 max-w-[58ch] text-xs leading-[1.6] text-stone-dim sm:text-sm">
              {STUDIO_PROFILE.illustrativeNotice}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter showcase by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => onFilterChange("all")}
              aria-pressed={filter === "all"}
              className={`pressable cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold ${
                filter === "all"
                  ? "border-gold bg-gold/15 text-gold-bright"
                  : "border-transparent bg-transparent text-stone hover:border-rule-subtle hover:text-alabaster"
              }`}
            >
              All ({CASE_STUDIES.length})
            </button>
            {DISCIPLINES.map((discipline) => {
              const active = filter === discipline.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => onFilterChange(discipline.id)}
                  aria-pressed={active}
                  className={`pressable cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium ${
                    active
                      ? "border-gold bg-gold/15 text-gold-bright font-semibold"
                      : "border-transparent bg-transparent text-stone hover:border-rule-subtle hover:text-alabaster"
                  }`}
                >
                  {discipline.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Rounded Showcase Plates */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleStudies.map((study, index) => {
            const spanClass = getSpanClass(index, visibleStudies.length);
            const isFullWidth = spanClass === "lg:col-span-12";
            const primary = getDisciplineById(study.primaryDiscipline);

            return (
              <article
                key={study.slug}
                className={`specimen-card reveal-plate group flex flex-col overflow-hidden rounded-[20px] border hairline-gold bg-basalt transition-colors duration-200 hover:border-gold/55 ${spanClass} ${
                  isFullWidth
                    ? "lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
                    : ""
                }`}
              >
                <div className="flex flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-sans text-xl font-medium tracking-[-0.015em] text-alabaster sm:text-2xl">
                        <button
                          type="button"
                          onClick={() => onInspectCase(study)}
                          className="cursor-pointer text-left transition-colors hover:text-gold-bright"
                        >
                          {study.title}
                        </button>
                      </h3>
                      <span className="rounded-full border border-rule-subtle bg-obsidian-deep px-3 py-1 font-mono text-[11px] text-gold">
                        {primary.shortLabel}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-[1.65] text-stone">
                      {study.headline}
                    </p>
                    {isFullWidth && (
                      <p className="mt-3 text-sm leading-[1.65] text-stone-dim">
                        {study.summary}
                      </p>
                    )}
                  </div>

                  {isFullWidth && (
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-5">
                      <span className="font-mono text-[11px] text-stone-dim">
                        {study.plateNumber} · {study.specimenLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onInspectCase(study)}
                        className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                      >
                        <span>Inspect Dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onInspectCase(study)}
                  aria-label={`Inspect ${study.title} case study`}
                  className={`block w-full cursor-pointer overflow-hidden bg-transparent text-left ${
                    isFullWidth
                      ? "order-first p-4 sm:p-5 lg:order-last"
                      : "mx-auto mt-auto px-4 pb-4 sm:px-5 sm:pb-5"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-rule-subtle bg-obsidian-deep">
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      loading="lazy"
                      className="specimen-image h-full w-full object-cover"
                    />
                  </div>
                </button>

                {!isFullWidth && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle px-5 py-3.5 sm:px-6">
                    <span className="font-mono text-[11px] text-stone-dim">
                      {study.plateNumber} · {study.specimenLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectCase(study)}
                      className="pressable inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-gold hover:text-gold-bright"
                    >
                      <span>Inspect Dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
