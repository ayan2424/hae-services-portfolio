"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Lock, ShieldCheck, Users } from "lucide-react";
import {
  CASE_STUDIES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface AtelierHeroProps {
  onInspectCase: (study: CaseStudy) => void;
  onStartBrief: (disciplineId?: DisciplineId) => void;
}

const CURTAIN_SLUGS = [
  "meridian-monograph-series",
  "aurelia-architectural-house",
  "vektor-client-ledger",
  "maison-verre-identity",
];

const TRUST_PILLARS = [
  {
    icon: Users,
    title: "Direct Senior Principals",
    sub: "Work directly with the leads crafting your release",
  },
  {
    icon: ShieldCheck,
    title: "Full Code & Asset Ownership",
    sub: "Clean repositories, press masters & vector files",
  },
  {
    icon: Lock,
    title: "NDA-Ready Governance",
    sub: "Structured milestones for founders & enterprise",
  },
];

export function AtelierHero({
  onInspectCase,
  onStartBrief,
}: AtelierHeroProps) {
  const curtainStudies = CURTAIN_SLUGS.map(
    (slug) => CASE_STUDIES.find((c) => c.slug === slug) ?? CASE_STUDIES[0]
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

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
    <section
      id="top"
      aria-label="HAE Services — Sovereign Atelier Opening"
      className="relative bg-obsidian-deep pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-12 lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Monumental Editorial Split */}
        <div className="grid grid-cols-1 gap-8 border-b hairline-gold pb-8 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.72fr)] lg:items-end lg:pb-10">
          <div>
            <h1 className="font-display text-[clamp(2.5rem,4.9vw,4.95rem)] font-normal leading-[1.01] tracking-[-0.03em] text-alabaster">
              Craft that earns trust before a word is spoken.
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:border-l lg:hairline-gold lg:pl-8">
            <p className="text-sm leading-[1.68] text-stone sm:text-base">
              HAE Services is a private multidisciplinary house uniting eBooks,
              flagship websites, custom web apps, native mobile apps, technical
              SEO, brand identity, and graphic design under one uncompromising
              standard.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={() => onStartBrief()}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
              >
                <span>Commission a Project</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border hairline-gold bg-basalt px-5 py-3.5 text-xs font-medium text-alabaster hover:border-gold hover:text-gold-bright sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-success" strokeWidth={2} />
                    <span className="text-success">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-gold" strokeWidth={1.6} />
                    <span>{STUDIO_PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 4-Panel Expanding Panoramic Atelier Curtain */}
        <div
          role="region"
          aria-label="Interactive showcase curtain across disciplines"
          className="mt-7 grid grid-cols-1 gap-3 lg:flex lg:h-[390px] lg:flex-row lg:gap-3"
        >
          {curtainStudies.map((study, idx) => {
            const isOpen = idx === activeIndex;
            const discipline = getDisciplineById(study.primaryDiscipline);

            return (
              <div
                key={study.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  if (isOpen) {
                    onInspectCase(study);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isOpen) onInspectCase(study);
                    else setActiveIndex(idx);
                  }
                }}
                aria-expanded={isOpen}
                className={`group relative cursor-pointer overflow-hidden border transition-[flex-grow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-gold-bright ${
                  isOpen
                    ? "h-[320px] border-gold/65 bg-basalt lg:h-full lg:flex-[3.4]"
                    : "h-[112px] hairline-gold bg-obsidian hover:border-gold/45 lg:h-full lg:flex-[1]"
                }`}
              >
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "scale-100 opacity-95" : "scale-105 opacity-45 group-hover:opacity-65"
                  }`}
                />

                {/* Smooth Architectural Dark Gradient Scrim for Guaranteed Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: isOpen
                      ? "linear-gradient(180deg, rgba(5,5,7,0.12) 0%, rgba(5,5,7,0.42) 55%, rgba(5,5,7,0.92) 100%)"
                      : "linear-gradient(180deg, rgba(5,5,7,0.5) 0%, rgba(5,5,7,0.88) 100%)",
                  }}
                />

                {/* Panel Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-gold tabular">
                      {study.plateNumber}
                    </span>
                    <span className="border border-gold/35 bg-obsidian-deep/80 px-2.5 py-0.5 font-mono text-[11px] text-alabaster backdrop-blur-sm">
                      {discipline.shortLabel}
                    </span>
                  </div>

                  {isOpen ? (
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div className="min-w-0 max-w-md">
                        <h2 className="font-display text-2xl font-normal leading-[1.12] text-alabaster sm:text-3xl">
                          {study.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 text-xs leading-[1.55] text-alabaster/80 sm:text-sm">
                          {study.headline}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-gold px-4 py-2 text-xs font-semibold text-obsidian-deep">
                        <span>Inspect Dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                      </span>
                    </div>
                  ) : (
                    <div>
                      <div className="font-display text-lg font-normal text-alabaster">
                        {study.title}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-stone-dim">
                        Expand specimen →
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Executive Trust Architecture Strip */}
        <div className="mt-7 grid grid-cols-1 border hairline-gold bg-basalt md:grid-cols-3">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`flex items-start gap-3.5 px-5 py-4 sm:px-6 ${
                  idx < TRUST_PILLARS.length - 1
                    ? "border-b hairline-gold md:border-r md:border-b-0"
                    : ""
                }`}
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  strokeWidth={1.6}
                />
                <div>
                  <div className="text-sm font-semibold text-alabaster">
                    {pillar.title}
                  </div>
                  <div className="mt-0.5 text-xs text-stone">{pillar.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
