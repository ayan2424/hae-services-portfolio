"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PrismMark } from "@/components/prism/PrismMark";
import { EditionSwitcher } from "@/components/EditionSwitcher";
import { VaultHero } from "./VaultHero";
import { PrismWorks } from "@/components/prism/PrismWorks";
import { CommissionComposer } from "@/components/CommissionComposer";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import {
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  getCaseStudyBySlug,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

const VAULT_NAV = [
  { href: "#works", label: "Showcase" },
  { href: "#disciplines", label: "Capabilities" },
  { href: "#method", label: "Process" },
  { href: "#commission", label: "Commission" },
];

export function VaultExperience() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workFilter, setWorkFilter] = useState<"all" | DisciplineId>("all");
  const [inspectedStudy, setInspectedStudy] = useState<CaseStudy | null>(null);
  const [briefDisciplines, setBriefDisciplines] = useState<DisciplineId[]>([
    "websites",
    "branding",
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const launchBrief = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) {
      setBriefDisciplines(disciplines);
    }
    setInspectedStudy(null);
    const el = document.getElementById("commission");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-obsidian-deep pt-1 pb-6 text-alabaster">
      {/* Executive Rounded Vault Topbar */}
      <header className="sticky top-3 z-40 mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div className="flex h-[68px] items-center justify-between gap-4 rounded-[18px] border hairline-gold bg-basalt/92 px-4 backdrop-blur-md sm:px-6">
          <Link
            href="/vault"
            className="flex shrink-0 items-center gap-3 text-alabaster"
            aria-label="HAE Services — Obsidian Vault Edition"
          >
            <PrismMark className="h-9 w-9" />
            <span className="text-base font-semibold tracking-[-0.015em] whitespace-nowrap sm:text-lg">
              {STUDIO_PROFILE.brandName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {VAULT_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-stone transition-colors hover:text-gold-bright"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <EditionSwitcher active="vault" shape="pill" />
            <button
              type="button"
              onClick={() => launchBrief()}
              className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <span>Start Commission</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <button
            type="button"
            data-tour="mobile-menu-trigger"
            onClick={() =>
              setMobileOpen((o) => {
                const next = !o;
                if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
                return next;
              })
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-alabaster md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-[18px] border hairline-gold bg-basalt p-4 md:hidden">
            <EditionSwitcher
              active="vault"
              shape="pill"
              mobile
              onNavigate={() => setMobileOpen(false)}
            />
            <nav className="mt-3 flex flex-col gap-1">
              {VAULT_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-rule-subtle py-2.5 text-sm font-medium text-alabaster"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                launchBrief();
              }}
              className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep"
            >
              <span>Start Commission</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        )}
      </header>

      <main>
        <VaultHero
          onInspectCase={setInspectedStudy}
          onLaunchScope={(disciplines) => launchBrief(disciplines)}
        />

        <PrismWorks
          filter={workFilter}
          onFilterChange={setWorkFilter}
          onInspectCase={setInspectedStudy}
        />

        {/* Structured Executive Capability Matrix (All 7 Disciplines Scannable at Once) */}
        <section
          id="disciplines"
          aria-labelledby="vault-capabilities-heading"
          className="scroll-mt-24 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
        >
          <div className="rounded-[24px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-5 border-b border-rule-subtle pb-7 lg:grid-cols-2 lg:items-end">
              <h2
                id="vault-capabilities-heading"
                className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
              >
                Capability Specification Matrix
              </h2>
              <p className="max-w-[56ch] text-sm leading-[1.65] text-stone lg:justify-self-end">
                Compare every HAE Services practice side by side — inspect a
                curated studio specimen or launch a scoped brief directly.
              </p>
            </div>

            <div className="mt-6 divide-y divide-rule-subtle">
              {DISCIPLINES.map((discipline) => {
                const study = getCaseStudyBySlug(discipline.featuredCaseSlug);
                return (
                  <div
                    key={discipline.id}
                    className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)_auto] lg:items-center lg:gap-8"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-gold tabular">
                        DISCIPLINE {discipline.code}
                      </span>
                      <h3 className="mt-1 font-sans text-xl font-medium text-alabaster">
                        {discipline.title}
                      </h3>
                      <p className="mt-1 text-xs text-stone-dim">
                        {discipline.engagementNote}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm leading-[1.62] text-stone">
                        {discipline.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {discipline.deliverables.slice(0, 2).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-rule-subtle bg-basalt px-3 py-1 text-[11px] text-alabaster/85"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => setInspectedStudy(study)}
                        className="pressable cursor-pointer whitespace-nowrap rounded-full border hairline-gold bg-basalt px-4 py-2 text-xs font-medium text-alabaster hover:border-gold"
                      >
                        Specimen
                      </button>
                      <button
                        type="button"
                        onClick={() => launchBrief([discipline.id])}
                        className="pressable inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                      >
                        <span>Scope</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compact 4-Stage Delivery Governance Band */}
        <section
          id="method"
          aria-labelledby="vault-method-heading"
          className="scroll-mt-24 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6"
        >
          <div className="rounded-[24px] border hairline-gold bg-obsidian p-5 sm:p-8 lg:p-10">
            <h2
              id="vault-method-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-alabaster"
            >
              Engagement Governance
            </h2>
            <ol className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage, idx) => (
                <li
                  key={stage.numeral}
                  className="flex flex-col justify-between rounded-[18px] border hairline-gold bg-basalt p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-rule-subtle pb-3">
                      <span className="font-mono text-sm text-gold">
                        {stage.numeral}
                      </span>
                      <span className="font-mono text-[11px] text-stone-dim tabular">
                        0{idx + 1} / 04
                      </span>
                    </div>
                    <h3 className="mt-4 font-sans text-lg font-semibold text-alabaster">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.62] text-stone">
                      {stage.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-rule-subtle pt-3 text-xs font-semibold text-gold-bright">
                    {stage.artifact}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pre-filled Commission Vessel */}
        <div className="mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
          <div className="overflow-hidden rounded-[24px] border hairline-gold">
            <CommissionComposer
              preselectedDisciplines={briefDisciplines}
              variant="prism"
            />
          </div>
        </div>
      </main>

      {/* Rounded Vault Footer */}
      <footer className="mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div className="rounded-[24px] border hairline-gold bg-basalt px-6 py-9 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-rule-subtle pb-7">
            <div className="flex items-center gap-3">
              <PrismMark className="h-9 w-9" />
              <div>
                <div className="font-sans text-lg font-semibold text-alabaster">
                  {STUDIO_PROFILE.brandName}
                </div>
                <div className="text-xs text-stone-dim">
                  Obsidian Vault Edition · {STUDIO_PROFILE.positioningLine}
                </div>
              </div>
            </div>

            <EditionSwitcher active="vault" shape="pill" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-dim">
            <span>
              &copy; {new Date().getFullYear()} {STUDIO_PROFILE.brandName}. All
              rights reserved.
            </span>
            <a
              href={`mailto:${STUDIO_PROFILE.email}`}
              className="font-medium text-gold hover:text-gold-bright"
            >
              {STUDIO_PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyDrawer
        study={inspectedStudy}
        onClose={() => setInspectedStudy(null)}
        onCommissionSimilar={(disciplines) => launchBrief(disciplines)}
        variant="prism"
      />
    </div>
  );
}
