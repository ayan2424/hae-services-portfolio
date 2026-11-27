"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
import { Footer } from "@/components/Footer";
import {
  CASE_STUDIES,
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";
import { ALL_EDITIONS } from "@/data/editions";

interface LogEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: "gold" | "alabaster" | "stone" | "success" | "danger" }[];
}

const NAV_ITEMS = [
  { href: "#cli-stage", label: "Console" },
  { href: "#spec-monitor", label: "Monitor" },
  { href: "#commission", label: "Commission" },
];

const QUICK_COMMANDS = [
  "help",
  "services",
  "works",
  "open 1",
  "open 3",
  "open 4",
  "process",
  "contact",
  "editions",
  "clear",
];

const BOOT_ENTRIES: LogEntry[] = [
  {
    id: 1,
    lines: [
      { text: "HAE SERVICES SHELL v2.6 — OBSIDIAN & SOVEREIGN GOLD", tone: "gold" },
      {
        text: "Publishing, Brand Identity & Software Engineering House (7 Disciplines).",
        tone: "alabaster",
      },
      {
        text: "  [I]   eBooks & Digital Publishing     [V]   Technical SEO & Search Growth",
        tone: "stone",
      },
      {
        text: "  [II]  Flagship Websites               [VI]  Brand Identity Systems",
        tone: "stone",
      },
      {
        text: "  [III] Custom Web Applications         [VII] Graphic & Editorial Design",
        tone: "stone",
      },
      {
        text: "  [IV]  Native Mobile Applications      Direct: commissions@haeservices.studio",
        tone: "stone",
      },
      {
        text: "Type 'help', click any command chip below, or run 'open 1' through 'open 7' to inspect specimens.",
        tone: "gold",
      },
    ],
  },
];

export function TerminalExperience() {
  const [entries, setEntries] = useState<LogEntry[]>(BOOT_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [activeStudy, setActiveStudy] = useState<CaseStudy>(CASE_STUDIES[2]);
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["web-apps", "native-apps"]);
  const nextIdRef = useRef(2);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [entries]);

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    const normalized = cmd.toLowerCase();

    if (normalized === "clear" || normalized === "cls") {
      setEntries(BOOT_ENTRIES);
      setInput("");
      return;
    }

    let output: LogEntry["lines"] = [];

    if (normalized === "help" || normalized === "?") {
      output = [
        { text: "AVAILABLE COMMANDS:", tone: "gold" },
        { text: "  services      List all 7 HAE Services disciplines", tone: "alabaster" },
        { text: "  works         Display curated specimen plates (01–07)", tone: "alabaster" },
        { text: "  open <1-7>    Load plate 1–7 into the right Specimen Monitor", tone: "alabaster" },
        { text: "  dossier       Open full architecture drawer for active plate", tone: "alabaster" },
        { text: "  process       Show 4-stage delivery protocol", tone: "alabaster" },
        { text: "  about         Studio positioning & ownership standards", tone: "alabaster" },
        { text: "  contact       Direct studio email & response commitment", tone: "alabaster" },
        { text: "  commission    Jump directly to the interactive project brief", tone: "alabaster" },
        { text: "  editions      List all 12 Obsidian & Gold design editions", tone: "alabaster" },
        { text: "  clear         Reset console buffer", tone: "stone" },
      ];
    } else if (normalized === "services" || normalized === "disciplines") {
      output = [
        { text: "SEVEN CORE DISCIPLINES — HAE SERVICES:", tone: "gold" },
        ...DISCIPLINES.map((d) => ({
          text: `  [${d.code.padEnd(3, " ")}] ${d.title} — ${d.engagementNote}`,
          tone: "alabaster" as const,
        })),
      ];
    } else if (normalized === "works" || normalized === "projects" || normalized === "ls") {
      output = [
        { text: "ILLUSTRATIVE STUDIO SPECIMENS (run 'open 1' .. 'open 7'):", tone: "gold" },
        ...CASE_STUDIES.map((c, idx) => ({
          text: `  ${idx + 1}. ${c.plateNumber} · ${c.title} [${getDisciplineById(c.primaryDiscipline).shortLabel}]`,
          tone: "alabaster" as const,
        })),
      ];
    } else if (normalized.startsWith("open ")) {
      const arg = normalized.replace("open ", "").trim();
      const idx = Number.parseInt(arg, 10) - 1;
      const found =
        !Number.isNaN(idx) && idx >= 0 && idx < CASE_STUDIES.length
          ? CASE_STUDIES[idx]
          : CASE_STUDIES.find((c) => c.slug.includes(arg) || c.title.toLowerCase().includes(arg));

      if (found) {
        setActiveStudy(found);
        output = [
          { text: `LOADED ${found.plateNumber}: ${found.title}`, tone: "success" },
          { text: `Client Context: ${found.clientDescriptor}`, tone: "alabaster" },
          { text: `Summary: ${found.headline}`, tone: "stone" },
          { text: "Type 'dossier' or click 'Open Full Dossier' on the right monitor.", tone: "gold" },
        ];
      } else {
        output = [
          {
            text: `Plate '${arg}' not found. Try 'open 1' through 'open 7' or run 'works'.`,
            tone: "danger",
          },
        ];
      }
    } else if (normalized === "dossier") {
      setDrawerStudy(activeStudy);
      output = [
        { text: `Opening architecture dossier for ${activeStudy.title}...`, tone: "success" },
      ];
    } else if (normalized === "process" || normalized === "method") {
      output = [
        { text: "FOUR-STAGE COMMISSION PROTOCOL:", tone: "gold" },
        ...PROCESS_STAGES.map((s) => ({
          text: `  STAGE ${s.numeral} · ${s.title} -> ${s.artifact}`,
          tone: "alabaster" as const,
        })),
      ];
    } else if (normalized === "about" || normalized === "whoami") {
      output = [
        { text: `${STUDIO_PROFILE.brandName} — ${STUDIO_PROFILE.positioningLine}`, tone: "gold" },
        { text: STUDIO_PROFILE.availabilityNote, tone: "alabaster" },
        { text: STUDIO_PROFILE.illustrativeNotice, tone: "stone" },
      ];
    } else if (normalized === "contact" || normalized === "email") {
      output = [
        { text: `DIRECT STUDIO DESK: ${STUDIO_PROFILE.email}`, tone: "gold" },
        { text: STUDIO_PROFILE.responseCommitment, tone: "success" },
        { text: "Run 'commission' to jump straight to the project brief composer.", tone: "stone" },
      ];
    } else if (normalized === "commission" || normalized === "brief") {
      scrollToCommission(activeStudy.disciplines);
      output = [
        { text: "Scrolling to Commission Brief Composer with active disciplines pre-filled...", tone: "success" },
      ];
    } else if (normalized === "editions") {
      output = [
        { text: "12 OBSIDIAN & SOVEREIGN GOLD EDITIONS (visit /editions):", tone: "gold" },
        ...ALL_EDITIONS.map((e) => ({
          text: `  ${e.code}  ${e.href.padEnd(10, " ")} ${e.fullLabel} (${e.categoryLabel})`,
          tone: "alabaster" as const,
        })),
      ];
    } else {
      output = [
        {
          text: `Command not recognized: '${cmd}'. Run 'help' to see available commands.`,
          tone: "danger",
        },
      ];
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: cmd, lines: output }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(history[next]);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
      <EditionShellHeader
        active="terminal"
        editionSubtitle="Command CLI · Split Monitor"
        navItems={NAV_ITEMS}
        ctaLabel="Commission"
        onCtaClick={() => scrollToCommission()}
        styleVariant="sharp"
      />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b hairline-gold pb-5">
          <div>
            <h1 className="font-mono text-[clamp(1.6rem,3.4vw,2.7rem)] font-medium tracking-[-0.02em] text-alabaster">
              hae@services:~$ <span className="text-gold-bright">explore --all</span>
            </h1>
            <p className="mt-2 max-w-[60ch] text-sm text-stone">
              Interactive command-line portfolio for engineers, founders, and
              technical buyers — type or click commands in the console to inspect
              live specimens in the monitor.
            </p>
          </div>
          <Link
            href="/editions"
            className="font-mono text-xs text-gold hover:text-gold-bright hover:underline"
          >
            /editions (All 12 Themes) →
          </Link>
        </div>

        {/* SPLIT-SCREEN CLI + LIVE SPECIMEN MONITOR */}
        <section
          id="cli-stage"
          className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
        >
          {/* Left Interactive Terminal */}
          <div className="flex flex-col border hairline-gold bg-obsidian">
            <div className="flex items-center justify-between gap-3 border-b hairline-gold bg-basalt px-4 py-3">
              <div className="flex items-center gap-2.5">
                <TerminalIcon className="h-4 w-4 text-gold" strokeWidth={1.75} />
                <span className="font-mono text-xs text-alabaster">
                  hae-services-cli — bash — 7 disciplines loaded
                </span>
              </div>
              <span className="font-mono text-[11px] text-success">ONLINE</span>
            </div>

            {/* Output Buffer */}
            <div
              role="log"
              aria-live="polite"
              className="h-[380px] overflow-y-auto p-4 font-mono text-xs leading-[1.68] sm:h-[430px] sm:p-5"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="mb-4 last:mb-0">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-gold-bright">
                      <span className="text-gold-muted">hae@services:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <div className="mt-1 space-y-1">
                    {entry.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className={`whitespace-pre-wrap break-words ${
                          line.tone === "gold"
                            ? "text-gold font-medium"
                            : line.tone === "success"
                              ? "text-success"
                              : line.tone === "danger"
                                ? "text-danger"
                                : line.tone === "stone"
                                  ? "text-stone"
                                  : "text-alabaster"
                        }`}
                      >
                        {line.text}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>

            {/* Clickable Quick Commands */}
            <div className="flex flex-wrap gap-1.5 border-t border-rule-subtle bg-basalt/60 px-4 py-3">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="pressable cursor-pointer border hairline-gold bg-obsidian-deep px-2.5 py-1 font-mono text-[11px] text-gold hover:bg-gold hover:text-obsidian-deep"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t hairline-gold bg-obsidian-deep px-4 py-3"
            >
              <label htmlFor="cli-input" className="shrink-0 font-mono text-xs text-gold">
                hae@services:~$
              </label>
              <input
                id="cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type help, works, open 4, services..."
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-mono text-xs text-alabaster placeholder:text-stone-dim focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 bg-gold px-3.5 py-1.5 font-mono text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
              >
                <span>RUN</span>
                <CornerDownLeft className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </form>
          </div>

          {/* Right Live Obsidian Specimen Monitor */}
          <div
            id="spec-monitor"
            className="flex flex-col justify-between border hairline-gold bg-basalt p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b hairline-gold pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 border hairline-gold bg-obsidian-deep p-1">
                    <img
                      src="/images/client-logo-alpha.png"
                      alt="HAE Services emblem"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="font-mono text-xs text-gold tabular">
                    MONITOR · {activeStudy.plateNumber}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-stone-dim">
                  {activeStudy.specimenLabel}
                </span>
              </div>

              <div className="mt-4 overflow-hidden border hairline-gold bg-obsidian-deep">
                <div className="aspect-[16/10] w-full">
                  <img
                    key={activeStudy.slug}
                    src={activeStudy.image}
                    alt={activeStudy.imageAlt}
                    className="specimen-stage-enter h-full w-full object-cover"
                  />
                </div>
              </div>

              <h2 className="mt-4 font-sans text-2xl font-semibold text-alabaster">
                {activeStudy.title}
              </h2>
              <p className="mt-1 text-xs font-mono text-gold">
                {activeStudy.clientDescriptor}
              </p>
              <p className="mt-3 text-sm leading-[1.6] text-stone">
                {activeStudy.headline}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-rule-subtle pt-3.5 text-xs text-alabaster/90">
                {activeStudy.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                      strokeWidth={1.8}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-3 border-t hairline-gold pt-4">
              <div className="flex flex-wrap gap-1.5">
                {CASE_STUDIES.map((study, idx) => (
                  <button
                    key={study.slug}
                    type="button"
                    onClick={() => runCommand(`open ${idx + 1}`)}
                    aria-pressed={study.slug === activeStudy.slug}
                    className={`pressable cursor-pointer border px-2.5 py-1 font-mono text-[11px] tabular ${
                      study.slug === activeStudy.slug
                        ? "border-gold bg-gold font-semibold text-obsidian-deep"
                        : "border-rule-subtle bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                    }`}
                  >
                    0{idx + 1} · {getDisciplineById(study.primaryDiscipline).shortLabel}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerStudy(activeStudy)}
                  className="pressable inline-flex cursor-pointer items-center gap-2 bg-gold px-5 py-2.5 font-mono text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                >
                  <span>OPEN FULL DOSSIER</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCommission(activeStudy.disciplines)}
                  className="pressable inline-flex cursor-pointer items-center gap-1.5 border hairline-gold bg-obsidian-deep px-4 py-2.5 font-mono text-xs text-gold hover:border-gold"
                >
                  <span>COMMISSION THIS STACK</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="mt-8">
        <CommissionComposer
          preselectedDisciplines={preselected}
          variant="folio"
        />
      </div>

      <Footer />

      <CaseStudyDrawer
        study={drawerStudy}
        onClose={() => setDrawerStudy(null)}
        onCommissionSimilar={(discs) => scrollToCommission(discs)}
        variant="folio"
      />
    </div>
  );
}
