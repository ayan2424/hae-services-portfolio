"use client";

import { ArrowDownRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { DISCIPLINES, type DisciplineId } from "@/data/portfolio";
import { Prism3DCube } from "./Prism3DCube";

interface PrismHeroProps {
  activeDiscipline: DisciplineId | "all";
  onPickDiscipline: (id: DisciplineId) => void;
  onStartProject: () => void;
}

export function PrismHero({
  activeDiscipline,
  onPickDiscipline,
  onStartProject,
}: PrismHeroProps) {
  return (
    <section
      id="top"
      aria-label="HAE Services — Sovereign Prism Opening"
      className="mx-auto mt-3 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
    >
      <div className="relative flex min-h-[calc(100svh-96px)] flex-col justify-between overflow-hidden rounded-[28px] border hairline-gold bg-obsidian-deep px-5 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-10">
        {/* Ambient Obsidian + Warm Gold Architectural Studio Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 48% 42% at 50% 28%, rgba(212,175,106,0.16) 0%, rgba(120,76,24,0.08) 40%, rgba(5,5,7,0.98) 78%)",
          }}
        />

        {/* Center Stack: Unobstructed 3D Amber-Gold Glass Logo Cube + Crisp Hero Typography */}
        <div className="relative z-10 mx-auto my-auto flex max-w-[56rem] flex-col items-center text-center">
          {/* Interactive 3D Crystal Box with Floating Client Logo */}
          <div className="mb-3">
            <Prism3DCube />
          </div>

          <h1 className="font-sans text-[clamp(2.1rem,4.4vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-alabaster">
            Publishing, Brands &amp;{" "}
            <span className="text-gold-bright">Digital Software</span>{" "}
            <span className="block sm:inline">— Built Senior-First.</span>
          </h1>

          <p className="mt-4 max-w-[56ch] text-sm leading-[1.65] text-stone sm:text-base">
            HAE Services unites eBooks, flagship websites, custom web apps,
            native mobile apps, technical SEO, brand identity, and graphic
            design under one disciplined house.
          </p>

          {/* Clean Pill Action Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              id="hero-primary-cta"
              type="button"
              onClick={onStartProject}
              className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
            </button>

            <a
              href="#works"
              className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/45 bg-obsidian-deep/85 px-7 py-3.5 text-sm font-medium text-alabaster backdrop-blur-md hover:border-gold-bright hover:bg-gold-tint"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4 text-gold" strokeWidth={1.7} />
            </a>
          </div>

          {/* Grounded Honest Commitment Pill */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 rounded-full border border-rule-subtle bg-basalt/80 px-5 py-2 text-xs text-stone">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
              <span>Full Source &amp; Asset Ownership</span>
            </span>
            <span
              className="hidden h-3 w-px bg-rule sm:inline-block"
              aria-hidden="true"
            />
            <span>Seven Integrated Disciplines</span>
            <span
              className="hidden h-3 w-px bg-rule sm:inline-block"
              aria-hidden="true"
            />
            <span>Direct Senior Delivery</span>
          </div>
        </div>

        {/* Lower Recessed Seven-Discipline Interactive Pill Dock */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-4xl">
          <div
            role="group"
            aria-label="Jump to discipline showcase"
            className="flex flex-wrap items-center justify-center gap-1.5 rounded-[24px] border hairline-gold bg-basalt/90 p-2 backdrop-blur-md sm:rounded-full"
          >
            {DISCIPLINES.map((discipline) => {
              const isSelected = activeDiscipline === discipline.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => onPickDiscipline(discipline.id)}
                  aria-pressed={isSelected}
                  className={`pressable cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium sm:text-sm ${
                    isSelected
                      ? "bg-gold text-obsidian-deep font-semibold"
                      : "text-stone hover:bg-obsidian-deep hover:text-alabaster"
                  }`}
                >
                  {discipline.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
