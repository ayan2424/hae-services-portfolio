"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  FolderOpen,
  Layers,
  Mail,
  Menu,
  Minus,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { EditionSwitcher } from "@/components/EditionSwitcher";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommissionComposer } from "@/components/CommissionComposer";
import { Footer } from "@/components/Footer";
import {
  CASE_STUDIES,
  DISCIPLINES,
  PROCESS_STAGES,
  STUDIO_PROFILE,
  STUDIO_STANDARDS,
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

type WindowId = "works" | "disciplines" | "manifesto" | "method";

interface OsWindowState {
  id: WindowId;
  title: string;
  open: boolean;
  minimized: boolean;
  z: number;
  x: number;
  y: number;
}

const INITIAL_WINDOWS: Record<WindowId, OsWindowState> = {
  manifesto: {
    id: "manifesto",
    title: "HAE Services — Studio Identity.app",
    open: true,
    minimized: false,
    z: 20,
    x: 24,
    y: 22,
  },
  works: {
    id: "works",
    title: "Selected Specimens — Folio Explorer",
    open: true,
    minimized: false,
    z: 25,
    x: 410,
    y: 44,
  },
  disciplines: {
    id: "disciplines",
    title: "Seven Disciplines — Specification Sheet",
    open: false,
    minimized: false,
    z: 18,
    x: 150,
    y: 96,
  },
  method: {
    id: "method",
    title: "Delivery Protocol & Standards",
    open: false,
    minimized: false,
    z: 16,
    x: 260,
    y: 120,
  },
};

export function OsExperience() {
  const [windows, setWindows] = useState<Record<WindowId, OsWindowState>>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(30);
  const [selectedPlate, setSelectedPlate] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [drawerStudy, setDrawerStudy] = useState<CaseStudy | null>(null);
  const [preselected, setPreselected] = useState<DisciplineId[]>(["web-apps", "branding"]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clockLabel, setClockLabel] = useState("HAE STUDIO");
  const desktopRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: WindowId;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        setClockLabel(
          new Intl.DateTimeFormat("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date())
        );
      } catch {
        setClockLabel("ONLINE");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const focusWindow = (id: WindowId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, minimized: false, z: nextZ },
    }));
  };

  const toggleMinimize = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: !prev[id].minimized },
    }));
  };

  const closeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false },
    }));
  };

  const resetDesktop = () => {
    setWindows(INITIAL_WINDOWS);
    setTopZ(30);
  };

  const startDrag = (id: WindowId, e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    focusWindow(id);
    const win = windows[id];
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const active = dragRef.current;
    if (!active || !desktopRef.current) return;
    const bounds = desktopRef.current.getBoundingClientRect();
    const dx = e.clientX - active.startX;
    const dy = e.clientY - active.startY;
    const nextX = Math.max(8, Math.min(bounds.width - 360, active.origX + dx));
    const nextY = Math.max(8, Math.min(bounds.height - 160, active.origY + dy));
    setWindows((prev) => ({
      ...prev,
      [active.id]: { ...prev[active.id], x: nextX, y: nextY },
    }));
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) setPreselected(disciplines);
    setDrawerStudy(null);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  const dockItems: { id: WindowId; label: string; icon: typeof FolderOpen }[] = [
    { id: "manifesto", label: "Identity", icon: ShieldCheck },
    { id: "works", label: "Specimens", icon: FolderOpen },
    { id: "disciplines", label: "Disciplines", icon: Layers },
    { id: "method", label: "Protocol", icon: BookOpen },
  ];

  return (
    <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
      {/* TOP OS HARDWARE MENU BAR */}
      <header className="os-titlebar-metal sticky top-0 z-50 px-3 py-2 sm:px-5">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-alabaster"
              aria-label="HAE Studio OS Home"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full border hairline-gold bg-obsidian-deep p-1">
                <img
                  src="/images/client-logo-alpha.png"
                  alt="HAE Services emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-sm font-semibold whitespace-nowrap">
                HAE Services OS
              </span>
            </Link>
            <span className="hidden font-mono text-[11px] text-stone-dim md:inline">
              Obsidian &amp; Gold Interactive Workspace · Drag windows on desktop
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={resetDesktop}
              className="pressable hidden cursor-pointer items-center gap-1.5 rounded-full border hairline-gold bg-obsidian-deep px-3 py-1 font-mono text-[11px] text-stone hover:border-gold hover:text-gold-bright sm:inline-flex"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
              <span>Reset Layout</span>
            </button>
            <div className="hidden md:block">
              <EditionSwitcher active="os" shape="pill" />
            </div>
            <button
              type="button"
              onClick={() => scrollToCommission()}
              className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-3.5 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Brief</span>
            </button>
            <span className="hidden font-mono text-xs text-gold tabular sm:inline">
              {clockLabel}
            </span>
            <button
              type="button"
              data-tour="mobile-menu-trigger"
              onClick={() =>
                setMobileMenuOpen((v) => {
                  const next = !v;
                  if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
                  return next;
                })
              }
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close editions menu" : "Open editions menu"}
              className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-alabaster hover:border-gold md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mt-2.5 border-t hairline-gold pt-3 md:hidden">
            <EditionSwitcher
              active="os"
              shape="pill"
              mobile
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </div>
        )}
      </header>

      {/* INTERACTIVE DESKTOP CANVAS */}
      <main className="mx-auto max-w-[1440px] px-3 pt-4 pb-10 sm:px-5 lg:px-6">
        <div
          ref={desktopRef}
          className="os-desktop-surface relative min-h-[720px] rounded-[24px] border hairline-gold p-4 sm:p-6 lg:min-h-[760px] lg:overflow-hidden"
        >
          {/* Desktop Shortcut Icons (Right-side column on desktop, top bar on mobile) */}
          <div className="mb-5 flex flex-wrap gap-3 lg:absolute lg:top-6 lg:right-6 lg:z-10 lg:mb-0 lg:flex-col">
            {dockItems.map((item) => {
              const Icon = item.icon;
              const win = windows[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => focusWindow(item.id)}
                  className={`soft-ui-gold pressable flex w-[92px] cursor-pointer flex-col items-center gap-1.5 rounded-[14px] p-3 text-center transition-colors ${
                    win.open && !win.minimized ? "border-gold" : ""
                  }`}
                >
                  <Icon className="h-5 w-5 text-gold" strokeWidth={1.65} />
                  <span className="text-[11px] font-medium text-alabaster">
                    {item.label}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => scrollToCommission()}
              className="soft-ui-gold pressable flex w-[92px] cursor-pointer flex-col items-center gap-1.5 rounded-[14px] p-3 text-center"
            >
              <Mail className="h-5 w-5 text-gold-bright" strokeWidth={1.65} />
              <span className="text-[11px] font-medium text-gold-bright">
                Commission
              </span>
            </button>
          </div>

          {/* DRAGGABLE WINDOWS CONTAINER (Stacks cleanly on mobile/tablet, free-floating on lg+) */}
          <div className="space-y-4 lg:space-y-0">
            {/* WINDOW 1: STUDIO IDENTITY */}
            {windows.manifesto.open && !windows.manifesto.minimized && (
              <section
                aria-label={windows.manifesto.title}
                onMouseDown={() => focusWindow("manifesto")}
                style={{
                  zIndex: windows.manifesto.z,
                  left: `${windows.manifesto.x}px`,
                  top: `${windows.manifesto.y}px`,
                }}
                className="os-window-surface overflow-hidden rounded-[18px] border hairline-gold lg:absolute lg:w-[372px]"
              >
                <div
                  onPointerDown={(e) => startDrag("manifesto", e)}
                  onPointerMove={onDragMove}
                  onPointerUp={endDrag}
                  className="os-titlebar-metal flex cursor-grab items-center justify-between gap-2 px-4 py-2.5 active:cursor-grabbing"
                >
                  <span className="truncate font-mono text-[11px] text-gold">
                    {windows.manifesto.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Minimize Identity window"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize("manifesto");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Close Identity window"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeWindow("manifesto");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-gold-bright"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3.5">
                    <div className="soft-ui-gold flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] p-2">
                      <img
                        src="/images/client-logo-alpha.png"
                        alt="HAE Services emblem"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h1 className="font-display text-2xl leading-[1.08] text-alabaster">
                        {STUDIO_PROFILE.brandName}
                      </h1>
                      <p className="mt-1 font-mono text-[11px] text-gold">
                        7 Disciplines · 1 Senior House
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-[1.6] text-stone">
                    Publishing, brand identity, graphic systems, flagship
                    websites, custom web apps, native mobile apps, and technical
                    SEO — authored inside one tactile obsidian workspace.
                  </p>

                  <div className="mt-4 space-y-2 border-t border-rule-subtle pt-4 text-xs text-alabaster/90">
                    {STUDIO_STANDARDS.slice(0, 2).map((std) => (
                      <div key={std.title} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                          strokeWidth={1.8}
                        />
                        <span>{std.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => focusWindow("disciplines")}
                      className="pressable cursor-pointer rounded-full bg-gold px-4 py-2 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                    >
                      Open 7 Disciplines
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToCommission()}
                      className="pressable cursor-pointer rounded-full border hairline-gold bg-obsidian-deep px-4 py-2 text-xs font-medium text-alabaster hover:border-gold"
                    >
                      Start Brief
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* WINDOW 2: SELECTED SPECIMENS EXPLORER */}
            {windows.works.open && !windows.works.minimized && (
              <section
                aria-label={windows.works.title}
                onMouseDown={() => focusWindow("works")}
                style={{
                  zIndex: windows.works.z,
                  left: `${windows.works.x}px`,
                  top: `${windows.works.y}px`,
                }}
                className="os-window-surface overflow-hidden rounded-[18px] border hairline-gold lg:absolute lg:w-[680px]"
              >
                <div
                  onPointerDown={(e) => startDrag("works", e)}
                  onPointerMove={onDragMove}
                  onPointerUp={endDrag}
                  className="os-titlebar-metal flex cursor-grab items-center justify-between gap-2 px-4 py-2.5 active:cursor-grabbing"
                >
                  <span className="truncate font-mono text-[11px] text-gold">
                    {windows.works.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Minimize Specimens window"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize("works");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Close Specimens window"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeWindow("works");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-gold-bright"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[210px_minmax(0,1fr)]">
                  {/* Explorer Sidebar */}
                  <div className="border-b border-rule-subtle bg-obsidian-deep/75 p-3 sm:border-r sm:border-b-0">
                    <p className="px-2 pb-2 font-mono text-[11px] text-stone-dim">
                      PLATES (07)
                    </p>
                    <div className="space-y-1">
                      {CASE_STUDIES.map((study) => {
                        const active = study.slug === selectedPlate.slug;
                        return (
                          <button
                            key={study.slug}
                            type="button"
                            onClick={() => setSelectedPlate(study)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-left text-xs transition-colors ${
                              active
                                ? "bg-gold font-semibold text-obsidian-deep"
                                : "text-stone hover:bg-basalt hover:text-alabaster"
                            }`}
                          >
                            <span className="truncate">{study.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Specimen Preview Pane */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-gold tabular">
                        {selectedPlate.plateNumber}
                      </span>
                      <span className="font-mono text-[11px] text-stone-dim">
                        {selectedPlate.specimenLabel}
                      </span>
                    </div>

                    <div className="mt-3 overflow-hidden rounded-[12px] border hairline-gold bg-obsidian-deep">
                      <div className="aspect-[16/10] w-full">
                        <img
                          key={selectedPlate.slug}
                          src={selectedPlate.image}
                          alt={selectedPlate.imageAlt}
                          className="specimen-stage-enter h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <h2 className="mt-4 font-sans text-xl font-semibold text-alabaster">
                      {selectedPlate.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-[1.6] text-stone">
                      {selectedPlate.headline}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-3.5">
                      <span className="font-mono text-[11px] text-gold-bright">
                        {selectedPlate.disciplines
                          .map((id) => getDisciplineById(id).shortLabel)
                          .join(" · ")}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDrawerStudy(selectedPlate)}
                        className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                      >
                        <span>Open Dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* WINDOW 3: SEVEN DISCIPLINES */}
            {windows.disciplines.open && !windows.disciplines.minimized && (
              <section
                aria-label={windows.disciplines.title}
                onMouseDown={() => focusWindow("disciplines")}
                style={{
                  zIndex: windows.disciplines.z,
                  left: `${windows.disciplines.x}px`,
                  top: `${windows.disciplines.y}px`,
                }}
                className="os-window-surface overflow-hidden rounded-[18px] border hairline-gold lg:absolute lg:w-[640px]"
              >
                <div
                  onPointerDown={(e) => startDrag("disciplines", e)}
                  onPointerMove={onDragMove}
                  onPointerUp={endDrag}
                  className="os-titlebar-metal flex cursor-grab items-center justify-between gap-2 px-4 py-2.5 active:cursor-grabbing"
                >
                  <span className="truncate font-mono text-[11px] text-gold">
                    {windows.disciplines.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Minimize Disciplines window"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize("disciplines");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Close Disciplines window"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeWindow("disciplines");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-gold-bright"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="grid max-h-[430px] grid-cols-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2">
                  {DISCIPLINES.map((disc) => (
                    <div
                      key={disc.id}
                      className="rounded-[14px] border border-rule-subtle bg-obsidian-deep p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-gold tabular">
                          {disc.code} / VII
                        </span>
                        <button
                          type="button"
                          onClick={() => scrollToCommission([disc.id])}
                          className="cursor-pointer font-mono text-[11px] text-gold-bright hover:underline"
                        >
                          Brief →
                        </button>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold text-alabaster">
                        {disc.title}
                      </h3>
                      <p className="mt-1 text-xs leading-[1.55] text-stone">
                        {disc.engagementNote}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* WINDOW 4: DELIVERY PROTOCOL */}
            {windows.method.open && !windows.method.minimized && (
              <section
                aria-label={windows.method.title}
                onMouseDown={() => focusWindow("method")}
                style={{
                  zIndex: windows.method.z,
                  left: `${windows.method.x}px`,
                  top: `${windows.method.y}px`,
                }}
                className="os-window-surface overflow-hidden rounded-[18px] border hairline-gold lg:absolute lg:w-[540px]"
              >
                <div
                  onPointerDown={(e) => startDrag("method", e)}
                  onPointerMove={onDragMove}
                  onPointerUp={endDrag}
                  className="os-titlebar-metal flex cursor-grab items-center justify-between gap-2 px-4 py-2.5 active:cursor-grabbing"
                >
                  <span className="truncate font-mono text-[11px] text-gold">
                    {windows.method.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Minimize Protocol window"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMinimize("method");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Close Protocol window"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeWindow("method");
                      }}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-stone hover:border-gold hover:text-gold-bright"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 p-5">
                  {PROCESS_STAGES.map((stage) => (
                    <div
                      key={stage.numeral}
                      className="rounded-[12px] border border-rule-subtle bg-obsidian-deep p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-gold tabular">
                          STAGE {stage.numeral} / IV
                        </span>
                        <span className="font-mono text-[11px] text-stone-dim">
                          {stage.artifact}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-alabaster">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs leading-[1.55] text-stone">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* FLOATING OBSIDIAN & GOLD DOCK */}
          <div className="mt-6 flex justify-center lg:absolute lg:right-0 lg:bottom-5 lg:left-0 lg:z-40 lg:mt-0">
            <nav
              aria-label="HAE Studio OS Dock"
              className="liquid-glass inline-flex flex-wrap items-center justify-center gap-2 rounded-full border hairline-gold px-3 py-2"
            >
              {dockItems.map((item) => {
                const Icon = item.icon;
                const win = windows[item.id];
                const isRunning = win.open;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => focusWindow(item.id)}
                    className={`pressable relative inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                      isRunning && !win.minimized
                        ? "bg-gold text-obsidian-deep font-semibold"
                        : "bg-obsidian-deep/80 text-alabaster hover:text-gold-bright"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* DIRECT COMMISSION COMPOSER BELOW DESKTOP STAGE */}
        <div className="mt-5 overflow-hidden rounded-[24px] border hairline-gold">
          <CommissionComposer
            preselectedDisciplines={preselected}
            variant="prism"
          />
        </div>
      </main>

      <Footer />

      <CaseStudyDrawer
        study={drawerStudy}
        onClose={() => setDrawerStudy(null)}
        onCommissionSimilar={(discs) => scrollToCommission(discs)}
        variant="prism"
      />
    </div>
  );
}
