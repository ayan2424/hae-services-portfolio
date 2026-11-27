"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Globe,
  Layers,
  PenTool,
  Search,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import {
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  STUDIO_STANDARDS,
  getCaseStudyBySlug,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";
import { PrismMark } from "./PrismMark";
import { CommissionComposer } from "@/components/CommissionComposer";

const PRISM_ICONS: Record<DisciplineId, LucideIcon> = {
  ebooks: BookOpen,
  websites: Globe,
  "web-apps": Layers,
  "native-apps": Smartphone,
  seo: Search,
  branding: Compass,
  "graphic-design": PenTool,
};

interface PrismSectionsProps {
  onInspectCase: (study: CaseStudy) => void;
  onCommissionDiscipline: (disciplineId: DisciplineId) => void;
  briefDisciplines: DisciplineId[];
}

export function PrismSections({
  onInspectCase,
  onCommissionDiscipline,
  briefDisciplines,
}: PrismSectionsProps) {
  const [selectedId, setSelectedId] = useState<DisciplineId>("ebooks");
  const active = getDisciplineById(selectedId);
  const ActiveIcon = PRISM_ICONS[active.id];
  const featuredStudy = getCaseStudyBySlug(active.featuredCaseSlug);

  return (
    <>
      {/* Disciplines Vessel */}
      <section
        id="disciplines"
        aria-labelledby="prism-disciplines-heading"
        className="scroll-mt-24 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
      >
        <div className="rounded-[24px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-5 border-b border-rule-subtle pb-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
            <h2
              id="prism-disciplines-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
            >
              Seven Disciplines Under One Roof
            </h2>
            <p className="max-w-[56ch] text-sm leading-[1.65] text-stone lg:justify-self-end">
              Every service is built by senior specialists working from one
              shared visual and engineering standard — zero handoff drift across
              publishing, identity, software, and search.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div
              role="tablist"
              aria-label="HAE Services disciplines"
              className="flex flex-col gap-2"
            >
              {DISCIPLINES.map((discipline) => {
                const Icon = PRISM_ICONS[discipline.id];
                const isSelected = discipline.id === selectedId;
                return (
                  <button
                    key={discipline.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(discipline.id)}
                    className={`pressable flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 py-4 text-left sm:px-5 ${
                      isSelected
                        ? "border-gold bg-basalt text-alabaster"
                        : "border-rule-subtle bg-obsidian-deep text-stone hover:border-gold/45 hover:text-alabaster"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-gold bg-gold/15 text-gold-bright"
                            : "border-rule-subtle bg-basalt text-stone-dim"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <span className="truncate text-sm font-medium sm:text-base">
                        {discipline.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-gold-muted tabular">
                      {discipline.code}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={active.id}
              className="specimen-stage-enter flex flex-col justify-between rounded-[20px] border hairline-gold bg-basalt p-6 sm:p-8 lg:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-subtle pb-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-gold">
                      <ActiveIcon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-sans text-xl font-medium text-alabaster sm:text-2xl">
                        {active.title}
                      </h3>
                      <p className="text-xs text-stone-dim">
                        {active.engagementNote}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border hairline-gold bg-obsidian-deep px-3 py-1 font-mono text-[11px] text-gold tabular">
                    {active.code} / VII
                  </span>
                </div>

                <p className="mt-5 max-w-[62ch] text-sm leading-[1.7] text-stone sm:text-base">
                  {active.summary}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-[14px] border border-rule-subtle bg-obsidian-deep p-5">
                    <h4 className="font-mono text-xs text-gold">Deliverables</h4>
                    <ul className="mt-3.5 space-y-2.5">
                      {active.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-[1.55] text-alabaster/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                            strokeWidth={1.8}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[14px] border border-rule-subtle bg-obsidian-deep p-5">
                    <h4 className="font-mono text-xs text-gold">
                      Craft Standards
                    </h4>
                    <ul className="mt-3.5 space-y-2.5">
                      {active.standards.map((std) => (
                        <li
                          key={std}
                          className="border-b border-rule-subtle pb-2.5 text-sm leading-[1.55] text-stone last:border-b-0 last:pb-0"
                        >
                          {std}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                      {active.pairsWellWith.map((pair) => (
                        <span
                          key={pair}
                          className="rounded-full border hairline-gold bg-basalt px-2.5 py-1 text-[11px] font-medium text-gold-bright"
                        >
                          Pairs with {pair}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-6">
                <button
                  type="button"
                  onClick={() => onInspectCase(featuredStudy)}
                  className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border hairline-gold bg-obsidian-deep px-5 py-2.5 text-xs font-medium text-alabaster hover:border-gold sm:text-sm"
                >
                  <span>Inspect {featuredStudy.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" strokeWidth={1.6} />
                </button>

                <button
                  type="button"
                  onClick={() => onCommissionDiscipline(active.id)}
                  className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-6 py-2.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:text-sm"
                >
                  <span>Commission {active.shortLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Method & Commitments Vessel */}
      <section
        id="method"
        aria-labelledby="prism-method-heading"
        className="scroll-mt-24 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
      >
        <div className="rounded-[24px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-5 border-b border-rule-subtle pb-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
            <h2
              id="prism-method-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
            >
              Senior Delivery Architecture
            </h2>
            <p className="max-w-[56ch] text-sm leading-[1.65] text-stone lg:justify-self-end">
              Predictable milestones, tangible review artifacts, and complete
              source ownership from initial architecture through launch.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <li
                key={stage.numeral}
                className="flex flex-col justify-between rounded-[18px] border hairline-gold bg-basalt p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-rule-subtle pb-3.5">
                    <span className="font-mono text-sm font-medium text-gold">
                      {stage.numeral}
                    </span>
                    <span className="font-mono text-[11px] text-stone-dim tabular">
                      STAGE {idx + 1} / 4
                    </span>
                  </div>
                  <h3 className="mt-5 font-sans text-lg font-semibold text-alabaster">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-gold-bright">
                    {stage.focus}
                  </p>
                  <p className="mt-3 text-sm leading-[1.62] text-stone">
                    {stage.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-rule-subtle pt-3.5">
                  <span className="block font-mono text-[11px] text-stone-dim">
                    Output
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-alabaster">
                    {stage.artifact}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-rule-subtle pt-8 sm:grid-cols-2">
            {STUDIO_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-rule-subtle bg-obsidian-deep p-5 sm:p-6"
              >
                <dt className="font-sans text-base font-semibold text-alabaster">
                  {item.title}
                </dt>
                <dd className="mt-2 text-sm leading-[1.65] text-stone">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Commission Vessel (Shared Live Composer styled for Sovereign Prism) */}
      <div className="mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div className="overflow-hidden rounded-[24px] border hairline-gold">
          <CommissionComposer
            preselectedDisciplines={briefDisciplines}
            variant="prism"
          />
        </div>
      </div>

      {/* Rounded Architectural Footer */}
      <footer className="mx-auto mt-4 mb-6 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div className="rounded-[24px] border hairline-gold bg-basalt px-6 py-10 sm:px-10">
          <div className="grid grid-cols-1 gap-8 border-b border-rule-subtle pb-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <PrismMark className="h-8 w-8 text-gold" />
                <span className="font-sans text-xl font-semibold tracking-[-0.015em] text-alabaster">
                  {STUDIO_PROFILE.brandName}
                </span>
              </div>
              <p className="mt-3 max-w-[50ch] text-sm leading-[1.65] text-stone">
                {STUDIO_PROFILE.positioningLine}. Sovereign Prism Edition —
                switch anytime to compare with the Editorial Folio edition.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="pressable inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border hairline-gold bg-obsidian-deep px-4 py-2 text-xs font-medium text-gold-bright hover:border-gold"
                >
                  <span>View Editorial Folio Edition</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <a
                  href={`mailto:${STUDIO_PROFILE.email}`}
                  className="text-sm font-medium text-alabaster hover:text-gold-bright"
                >
                  {STUDIO_PROFILE.email}
                </a>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-stone">
                {DISCIPLINES.map((d) => (
                  <a
                    key={d.id}
                    href="#disciplines"
                    className="whitespace-nowrap hover:text-gold-bright"
                  >
                    {d.shortLabel}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-dim">
            <span>
              &copy; {new Date().getFullYear()} {STUDIO_PROFILE.brandName}. All
              rights reserved.
            </span>
            <span>
              Curated showcase works are illustrative studio specimens editable
              in <code className="text-stone">src/data/portfolio.ts</code>.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
