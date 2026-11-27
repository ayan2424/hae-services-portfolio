"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Compass, Layers } from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { Prism3DCube } from "@/components/prism/Prism3DCube";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import {
  CASE_STUDIES,
  DISCIPLINES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#spatial-stage", label: "3D Stage" },
  { href: "#studio-desk", label: "Studio Desk" },
  { href: "#tilt-gallery", label: "Tilt Works" },
  { href: "#commission", label: "Commission" },
];

const DESK_ARTIFACTS = [
  {
    id: "monograph",
    label: "Hardcover Monograph",
    coord: "DESK · NORTH-WEST",
    caseIndex: 0,
    tilt: "-rotate-2",
  },
  {
    id: "flagship",
    label: "Architectural Laptop",
    coord: "DESK · CENTER-LEFT",
    caseIndex: 1,
    tilt: "rotate-1",
  },
  {
    id: "mobile",
    label: "Titanium Mobile Slate",
    coord: "DESK · CENTER-RIGHT",
    caseIndex: 3,
    tilt: "-rotate-1",
  },
  {
    id: "stationery",
    label: "Gilt Brand Slipcase",
    coord: "DESK · SOUTH-WEST",
    caseIndex: 5,
    tilt: "rotate-2",
  },
  {
    id: "poster",
    label: "Swiss Exhibition Sheet",
    coord: "DESK · SOUTH-EAST",
    caseIndex: 6,
    tilt: "-rotate-1",
  },
];

function TiltSpecimenCard({
  study,
  onInspect,
}: {
  study: CaseStudy;
  onInspect: (study: CaseStudy) => void;
}) {
  const [transform, setTransform] = useState("perspective(900px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`
    );
  };

  const resetTilt = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{ transform }}
      className="specimen-card flex flex-col justify-between rounded-[22px] border hairline-gold bg-basalt p-5 transition-transform duration-200 hover:border-gold"
    >
      <div>
        <button
          type="button"
          onClick={() => onInspect(study)}
          className="block w-full cursor-pointer overflow-hidden rounded-[16px] border border-rule-subtle bg-obsidian-deep text-left"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="specimen-image h-full w-full object-cover"
            />
          </div>
        </button>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-gold tabular">
            {study.plateNumber}
          </span>
          <span className="font-mono text-[11px] text-stone-dim">
            {getDisciplineById(study.primaryDiscipline).shortLabel}
          </span>
        </div>

        <h3 className="mt-2 font-display text-2xl text-alabaster">
          {study.title}
        </h3>
        <p className="mt-2 text-sm leading-[1.6] text-stone">{study.summary}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule-subtle pt-4">
        <span className="font-mono text-[11px] text-stone-dim">
          {study.specimenLabel}
        </span>
        <button
          type="button"
          onClick={() => onInspect(study)}
          className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
        >
          <span>Inspect</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </button>
      </div>
    </article>
  );
}

export function SpatialExperience() {
  const [selectedDeskIndex, setSelectedDeskIndex] = useState(0);
  const [archivalTone, setArchivalTone] = useState(false);
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["branding", "websites"]);

  const activeArtifact = DESK_ARTIFACTS[selectedDeskIndex];
  const activeDeskStudy = CASE_STUDIES[activeArtifact.caseIndex];

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  const tickerItems = [
    ...DISCIPLINES.map((d) => `${d.code} · ${d.title.toUpperCase()}`),
    ...DISCIPLINES.map((d) => `${d.code} · ${d.title.toUpperCase()}`),
  ];

  return (
    <SmoothScrollProvider>
      <div
        id="top"
        className={`min-h-screen text-alabaster ${
          archivalTone ? "aurora-gold-mesh" : "bg-obsidian-deep"
        }`}
      >
        <EditionShellHeader
          active="spatial"
          editionSubtitle="3D Spatial · Studio Desk"
          navItems={NAV_ITEMS}
          ctaLabel="Commission"
          onCtaClick={() => scrollToCommission()}
          styleVariant="pill"
        />

        <main className="mx-auto max-w-[1440px] px-3 pt-4 pb-16 sm:px-5 lg:px-6">
          {/* 3D SPATIAL HERO WITH LIVE 3D GLASS CUBE */}
          <section
            id="spatial-stage"
            className="overflow-hidden rounded-[28px] border hairline-gold bg-obsidian"
          >
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:p-14">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-basalt px-3.5 py-1 font-mono text-[11px] text-gold">
                    <Compass className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Interactive 3D Stage · Pointer Reactive</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setArchivalTone((v) => !v)}
                    aria-pressed={archivalTone}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border hairline-gold bg-obsidian-deep px-3.5 py-1 font-mono text-[11px] text-gold-bright hover:border-gold"
                  >
                    <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>
                      {archivalTone ? "Tone: Warm Golden Glow" : "Tone: Pure Obsidian"}
                    </span>
                  </button>
                </div>

                <h1 className="mt-7 font-display text-[clamp(2.4rem,4.7vw,4.6rem)] leading-[1.03] tracking-[-0.025em] text-alabaster">
                  Tactile 3D craft across print, brand &amp;{" "}
                  <span className="text-gold-bright">spatial software.</span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-stone">
                  Move your cursor across the crystal HAE prism, pick up
                  physical artifacts from the drafting desk below, or tilt
                  through all seven HAE Services disciplines with responsive
                  micro-interactions.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToCommission()}
                    className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
                  >
                    <span>Start a Commission Brief</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <a
                    href="#studio-desk"
                    className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border hairline-gold bg-basalt px-6 py-3.5 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint"
                  >
                    <span>Explore Studio Desk</span>
                  </a>
                </div>
              </div>

              {/* Right 3D Optical Sculpture Stage */}
              <div className="flex flex-col items-center justify-center rounded-[24px] border hairline-gold bg-obsidian-deep px-6 py-10">
                <Prism3DCube />
                <p className="mt-4 text-center font-mono text-[11px] text-stone-dim">
                  Move cursor to orbit 6-face smoked amber-gold glass cube
                </p>
              </div>
            </div>

            {/* Kinetic Typography Ribbon */}
            <div className="overflow-hidden border-t hairline-gold bg-obsidian-deep py-3.5">
              <div className="kinetic-track gap-8 pr-8 font-mono text-xs text-gold">
                {tickerItems.map((item, idx) => (
                  <span key={`${item}-${idx}`} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* INTERACTIVE ARCHITECT'S DESK EXPLORATION */}
          <section
            id="studio-desk"
            aria-labelledby="desk-heading"
            className="mt-5 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-6 sm:p-9 lg:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule-subtle pb-6">
              <div>
                <h2
                  id="desk-heading"
                  className="font-display text-[clamp(1.9rem,3.3vw,3rem)] text-alabaster"
                >
                  Interactive Architect&apos;s Studio Desk
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm text-stone">
                  Select any physical object on the obsidian worktable to raise
                  its live specimen plate, architecture specifications, and
                  deliverables.
                </p>
              </div>
              <span className="font-mono text-xs text-gold tabular">
                {activeArtifact.coord}
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              {/* Clickable Desk Object Array */}
              <div className="grid grid-cols-1 gap-3.5 rounded-[22px] border hairline-gold bg-obsidian-deep p-5 sm:grid-cols-2">
                {DESK_ARTIFACTS.map((item, idx) => {
                  const study = CASE_STUDIES[item.caseIndex];
                  const isActive = idx === selectedDeskIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDeskIndex(idx)}
                      aria-pressed={isActive}
                      className={`pressable cursor-pointer rounded-[16px] border p-3.5 text-left transition-all ${
                        idx === 4 ? "sm:col-span-2" : ""
                      } ${
                        isActive
                          ? "border-gold bg-gold text-obsidian-deep"
                          : `hairline-gold bg-basalt text-alabaster hover:border-gold ${item.tilt}`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] tabular ${
                            isActive ? "text-obsidian-deep" : "text-gold"
                          }`}
                        >
                          {study.plateNumber}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-obsidian-deep/80" : "text-stone-dim"
                          }`}
                        >
                          {getDisciplineById(study.primaryDiscipline).shortLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold">{item.label}</p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isActive ? "text-obsidian-deep/80" : "text-stone"
                        }`}
                      >
                        {study.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Desk Inspection Plate */}
              <div className="flex flex-col justify-between rounded-[22px] border hairline-gold bg-basalt p-5 sm:p-7">
                <div>
                  <div className="overflow-hidden rounded-[16px] border hairline-gold bg-obsidian-deep">
                    <div className="aspect-[16/10] w-full">
                      <img
                        key={activeDeskStudy.slug}
                        src={activeDeskStudy.image}
                        alt={activeDeskStudy.imageAlt}
                        className="specimen-stage-enter h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-gold tabular">
                      {activeDeskStudy.plateNumber}
                    </span>
                    <span className="font-mono text-[11px] text-stone-dim">
                      {activeDeskStudy.specimenLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl text-alabaster sm:text-3xl">
                    {activeDeskStudy.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-stone">
                    {activeDeskStudy.headline}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-rule-subtle pt-4 text-xs text-alabaster/90">
                    {activeDeskStudy.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                          strokeWidth={1.8}
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setDrawerStudy(activeDeskStudy)}
                    className="pressable inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:text-sm"
                  >
                    <span>Open Full Dossier</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCommission(activeDeskStudy.disciplines)}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border hairline-gold bg-obsidian-deep px-4 py-2.5 text-xs font-medium text-alabaster hover:border-gold sm:text-sm"
                  >
                    <span>Commission Similar</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 3D TILT MICRO-INTERACTION GALLERY */}
          <section
            id="tilt-gallery"
            aria-labelledby="tilt-heading"
            className="mt-5 scroll-mt-24 rounded-[28px] border hairline-gold bg-obsidian p-6 sm:p-9 lg:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule-subtle pb-6">
              <div>
                <h2
                  id="tilt-heading"
                  className="font-display text-[clamp(1.9rem,3.3vw,3rem)] text-alabaster"
                >
                  Pointer-Tilt Specimen Deck
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm text-stone">
                  {STUDIO_PROFILE.illustrativeNotice}
                </p>
              </div>
              <span className="font-mono text-xs text-gold">
                3D Perspective Hover · 7 Plates
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CASE_STUDIES.map((study) => (
                <TiltSpecimenCard
                  key={study.slug}
                  study={study}
                  onInspect={(s) => setDrawerStudy(s)}
                />
              ))}
            </div>
          </section>

          <div className="mt-5 overflow-hidden rounded-[28px] border hairline-gold">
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
