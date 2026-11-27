"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
} from "lucide-react";
import {
  CASE_STUDIES,
  DISCIPLINES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface VaultHeroProps {
  onInspectCase: (study: CaseStudy) => void;
  onLaunchScope: (disciplines: DisciplineId[]) => void;
}

export function VaultHero({ onInspectCase, onLaunchScope }: VaultHeroProps) {
  const [plateIdx, setPlateIdx] = useState(0);
  const [pickedScopes, setPickedScopes] = useState<DisciplineId[]>([
    "websites",
    "branding",
  ]);

  const activeStudy = CASE_STUDIES[plateIdx];
  const activeDiscipline = getDisciplineById(activeStudy.primaryDiscipline);

  const toggleScope = (id: DisciplineId) => {
    setPickedScopes((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
    const matchingIdx = CASE_STUDIES.findIndex((c) => c.primaryDiscipline === id);
    if (matchingIdx >= 0) setPlateIdx(matchingIdx);
  };

  const stepPlate = (dir: 1 | -1) => {
    setPlateIdx(
      (prev) => (prev + dir + CASE_STUDIES.length) % CASE_STUDIES.length
    );
  };

  return (
    <section
      id="top"
      aria-label="HAE Services — Obsidian Vault Opening"
      className="mx-auto mt-3 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
    >
      <div className="relative overflow-hidden rounded-[26px] border hairline-gold bg-obsidian px-5 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-12">
        {/* Subtle Warm Sovereign Top Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 42% at 75% 15%, rgba(212,175,106,0.11) 0%, rgba(9,9,11,0) 70%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:items-center lg:gap-12">
          {/* Left Executive Authority Column */}
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border hairline-gold bg-basalt px-4 py-1.5 text-xs text-stone">
              <span
                className="h-2 w-2 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>{STUDIO_PROFILE.availabilityNote}</span>
            </div>

            <h1 className="mt-6 font-sans text-[clamp(2.35rem,4.5vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-alabaster">
              Where ambitious brands{" "}
              <span className="text-gold-bright">publish, build,</span> and
              scale.
            </h1>

            <p className="mt-5 max-w-[52ch] text-base leading-[1.68] text-stone sm:text-lg">
              One senior multidisciplinary partner for eBooks, flagship
              websites, custom web apps, native iOS &amp; Android apps,
              technical SEO, brand identity systems, and graphic design — zero
              agency bloat, full ownership.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={() => onLaunchScope(pickedScopes)}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
              >
                <span>Launch Project Brief</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
              </button>

              <a
                href="#works"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border hairline-gold bg-basalt px-6 py-3.5 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
              >
                <span>Browse All Seven Works</span>
              </a>
            </div>

            {/* Verifiable Client Assurance Ledger */}
            <dl className="mt-9 grid grid-cols-1 gap-3 border-t border-rule-subtle pt-6 sm:grid-cols-3">
              <div className="rounded-[14px] border border-rule-subtle bg-basalt/80 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-alabaster">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
                  <span>Full IP Ownership</span>
                </dt>
                <dd className="mt-1 text-xs text-stone-dim">
                  Clean code, press PDFs &amp; raw vectors
                </dd>
              </div>
              <div className="rounded-[14px] border border-rule-subtle bg-basalt/80 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-alabaster">
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={1.85} />
                  <span>Single Senior Team</span>
                </dt>
                <dd className="mt-1 text-xs text-stone-dim">
                  One house across all 7 disciplines
                </dd>
              </div>
              <div className="rounded-[14px] border border-rule-subtle bg-basalt/80 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-alabaster">
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={1.85} />
                  <span>Clear Milestones</span>
                </dt>
                <dd className="mt-1 text-xs text-stone-dim">
                  Direct reply within one business day
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Live Interactive Showcase Vault + One-Click Scope Builder */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border hairline-gold bg-basalt">
            {/* Showcase Plate Header */}
            <div className="flex items-center justify-between gap-3 border-b border-rule-subtle px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-gold tabular">
                  {activeStudy.plateNumber}
                </span>
                <span className="rounded-full border border-rule-subtle bg-obsidian-deep px-2.5 py-0.5 font-mono text-[11px] text-stone">
                  {activeDiscipline.shortLabel}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepPlate(-1)}
                  aria-label="Previous studio specimen"
                  className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rule-subtle bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
                <span className="px-1.5 font-mono text-[11px] text-stone-dim tabular">
                  {String(plateIdx + 1).padStart(2, "0")} / 07
                </span>
                <button
                  type="button"
                  onClick={() => stepPlate(1)}
                  aria-label="Next studio specimen"
                  className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rule-subtle bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Active Plate Visual */}
            <div key={activeStudy.slug} className="specimen-stage-enter p-4 pb-3">
              <button
                type="button"
                onClick={() => onInspectCase(activeStudy)}
                className="specimen-card group relative block w-full cursor-pointer overflow-hidden rounded-[16px] border border-rule-subtle bg-obsidian-deep text-left"
                aria-label={`Inspect ${activeStudy.title} full dossier`}
              >
                <div className="aspect-[16/9.6] w-full overflow-hidden">
                  <img
                    src={activeStudy.image}
                    alt={activeStudy.imageAlt}
                    className="specimen-image h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-rule-subtle bg-obsidian px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate font-sans text-base font-semibold text-alabaster">
                      {activeStudy.title}
                    </div>
                    <div className="truncate font-mono text-[11px] text-stone-dim">
                      {activeStudy.specimenLabel}
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-gold group-hover:text-gold-bright">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </span>
                </div>
              </button>
            </div>

            {/* Interactive One-Click Scope Composer inside the Hero */}
            <div className="border-t hairline-gold bg-obsidian-deep/90 p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-alabaster">
                  Assemble Your Custom Scope
                </span>
                <span className="font-mono text-[11px] text-gold tabular">
                  {pickedScopes.length} discipline
                  {pickedScopes.length === 1 ? "" : "s"} selected
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {DISCIPLINES.map((d) => {
                  const selected = pickedScopes.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleScope(d.id)}
                      aria-pressed={selected}
                      className={`pressable cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${
                        selected
                          ? "border-gold bg-gold text-obsidian-deep font-semibold"
                          : "border-rule-subtle bg-basalt text-stone hover:border-gold/60 hover:text-alabaster"
                      }`}
                    >
                      {d.shortLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onLaunchScope(pickedScopes)}
                className="pressable mt-4 flex w-full cursor-pointer items-center justify-between rounded-full border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs font-semibold text-gold-bright hover:bg-gold hover:text-obsidian-deep"
              >
                <span>
                  Continue with {pickedScopes.length} Selected Discipline
                  {pickedScopes.length === 1 ? "" : "s"}
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
