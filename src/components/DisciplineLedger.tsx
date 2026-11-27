"use client";

import { useState } from "react";
import {
  BookOpen,
  Globe,
  Layers,
  Smartphone,
  Search,
  Compass,
  PenTool,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import {
  DISCIPLINES,
  getCaseStudyBySlug,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface DisciplineLedgerProps {
  onInspectCase: (study: CaseStudy) => void;
  onCommissionDiscipline: (disciplineId: DisciplineId) => void;
}

const DISCIPLINE_ICONS: Record<DisciplineId, LucideIcon> = {
  ebooks: BookOpen,
  websites: Globe,
  "web-apps": Layers,
  "native-apps": Smartphone,
  seo: Search,
  branding: Compass,
  "graphic-design": PenTool,
};

export function DisciplineLedger({
  onInspectCase,
  onCommissionDiscipline,
}: DisciplineLedgerProps) {
  const [selectedId, setSelectedId] = useState<DisciplineId>("ebooks");
  const active = getDisciplineById(selectedId);
  const featuredStudy = getCaseStudyBySlug(active.featuredCaseSlug);
  const ActiveIcon = DISCIPLINE_ICONS[active.id];

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="scroll-mt-24 folio-void py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b hairline-gold pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <h2
            id="disciplines-heading"
            className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster"
          >
            Seven Disciplines, One Specification
          </h2>
          <p className="max-w-[56ch] text-sm leading-[1.65] text-stone sm:text-base lg:justify-self-end">
            Each discipline operates at specialist depth while sharing one
            design and engineering language — eliminating translation loss
            between your book, brand, software, and search growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border hairline-gold bg-obsidian lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Left Interactive Ledger Rail */}
          <div
            role="tablist"
            aria-label="HAE Services capability ledger"
            className="divide-y divide-rule-subtle border-b hairline-gold lg:border-r lg:border-b-0"
          >
            {DISCIPLINES.map((discipline) => {
              const Icon = DISCIPLINE_ICONS[discipline.id];
              const isSelected = discipline.id === selectedId;
              return (
                <button
                  key={discipline.id}
                  id={`ledger-tab-${discipline.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`ledger-panel-${discipline.id}`}
                  onClick={() => setSelectedId(discipline.id)}
                  className={`pressable flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6 ${
                    isSelected
                      ? "bg-basalt text-alabaster"
                      : "bg-obsidian text-stone hover:bg-basalt/60 hover:text-alabaster"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`font-mono text-xs tabular w-6 shrink-0 ${
                        isSelected ? "text-gold" : "text-stone-dim"
                      }`}
                    >
                      {discipline.code}
                    </span>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-gold" : "text-stone-dim"
                      }`}
                      strokeWidth={1.5}
                    />
                    <span className="truncate font-display text-lg font-normal sm:text-xl">
                      {discipline.title}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 shrink-0 transition-opacity ${
                      isSelected ? "bg-gold opacity-100" : "bg-gold opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Architectural Specification Sheet */}
          <div
            key={active.id}
            role="tabpanel"
            id={`ledger-panel-${active.id}`}
            aria-labelledby={`ledger-tab-${active.id}`}
            className="specimen-stage-enter flex flex-col justify-between bg-basalt p-6 sm:p-9 lg:p-11"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-subtle pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center border hairline-gold bg-obsidian text-gold">
                    <ActiveIcon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-alabaster sm:text-3xl">
                      {active.title}
                    </h3>
                    <p className="text-xs text-stone-dim">
                      {active.engagementNote}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-gold tabular">
                  DISCIPLINE {active.code} / VII
                </span>
              </div>

              <p className="mt-6 max-w-[64ch] text-base leading-[1.68] text-stone">
                {active.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-medium text-gold">
                    Core Deliverables
                  </h4>
                  <ul className="mt-4 space-y-3 border-t border-rule-subtle pt-4">
                    {active.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-[1.55] text-alabaster/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-gold">
                    Production Standards
                  </h4>
                  <ul className="mt-4 space-y-3 border-t border-rule-subtle pt-4">
                    {active.standards.map((std) => (
                      <li
                        key={std}
                        className="border-b border-rule-subtle pb-3 text-sm leading-[1.55] text-stone last:border-b-0 last:pb-0"
                      >
                        {std}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-rule-subtle pt-4">
                    <div className="font-mono text-xs text-stone-dim">
                      Commonly Paired With
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {active.pairsWellWith.map((pair) => (
                        <span
                          key={pair}
                          className="border hairline-gold bg-obsidian px-3 py-1 text-xs font-medium text-gold-bright"
                        >
                          {pair}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t hairline-gold pt-6">
              <button
                type="button"
                onClick={() => onInspectCase(featuredStudy)}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border hairline-gold bg-obsidian px-5 py-3 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
              >
                <span>Inspect {featuredStudy.title}</span>
                <ArrowUpRight className="h-4 w-4 text-gold" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => onCommissionDiscipline(active.id)}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-6 py-3 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
              >
                <span>Commission {active.shortLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
