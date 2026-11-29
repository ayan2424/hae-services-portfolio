"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  LayoutGrid,
  MousePointerClick,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import { ALL_EDITIONS, getEditionByKey, type EditionKey } from "@/data/editions";

const STORAGE_KEY = "hae_platform_tour_seen_v1";
const SESSION_ACTIVE_KEY = "hae_platform_tour_session_v1";
export const OPEN_TOUR_EVENT = "hae:open-platform-tour";
const SWITCHER_OPENED_EVENT = "hae:switcher-opened";
const OPEN_SWITCHER_COMMAND = "hae:open-switcher";

interface TourStep {
  id:
    | "welcome"
    | "open-dropdown"
    | "pick-theme"
    | "decide-theme"
    | "inspect-works"
    | "commission";
  title: string;
  summary: string;
  actionHint: string;
  interactiveCue?: string;
  desktopSelector?: string;
  mobileSelector?: string;
  scrollToSelector?: string;
  includeMatcher?: boolean;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface MatcherOption {
  id: string;
  label: string;
  subtitle: string;
  editionKeys: Exclude<EditionKey, "editions">[];
  reason: string;
}

const MATCHER_OPTIONS: MatcherOption[] = [
  {
    id: "saas-software",
    label: "SaaS / Web & Mobile Apps",
    subtitle: "Startups, founders & technical buyers",
    editionKeys: ["prism", "bento", "terminal"],
    reason:
      "Showcases 3D software craft, scannable Bento modules, or an interactive CLI developer experience.",
  },
  {
    id: "publishing-luxury",
    label: "eBooks, Publishing & Luxury Brand",
    subtitle: "Authors, editorial houses & ateliers",
    editionKeys: ["folio", "atelier", "stack"],
    reason:
      "Archival serif typography, panoramic showcase curtains, and narrative case-study storytelling.",
  },
  {
    id: "enterprise-b2b",
    label: "Enterprise & Multi-Service Scope",
    subtitle: "Corporate teams & structured RFPs",
    editionKeys: ["vault", "swiss", "folio"],
    reason:
      "Built-in multi-discipline scope assembly, clear assurance ledger, and mathematical Swiss clarity.",
  },
  {
    id: "creative-3d",
    label: "Interactive 3D & Product Showcase",
    subtitle: "Design directors & memorable launches",
    editionKeys: ["spatial", "os", "glass"],
    reason:
      "Tactile 3D glass prism, draggable studio OS windows, and luminous obsidian-gold depth.",
  },
  {
    id: "bold-campaign",
    label: "Bold Studio & Standout Campaign",
    subtitle: "Graphic design & high-contrast brands",
    editionKeys: ["bauhaus", "stack", "atelier"],
    reason:
      "High-contrast gold Neobrutalist geometry and multi-ratio visual masonry that stands out instantly.",
  },
  {
    id: "full-house",
    label: "Full-Suite Brand & Digital Launch",
    subtitle: "Web, brand, SEO, apps & book together",
    editionKeys: ["vault", "folio", "bento"],
    reason:
      "Combines executive authority, multi-discipline scope assembly, and instant project brief routing.",
  },
];

const TOUR_STEPS: TourStep[] = [
  {
    id: "welcome",
    title: "Welcome! Let's Take a Quick Guided Tour",
    summary:
      "New here? Don't worry — this short step-by-step walkthrough shows you exactly where to switch between 12 luxury designs, how to pick the best theme for your business, and how to view projects or send a brief.",
    actionHint:
      "You can click 'Skip Tutorial' anytime if you already know your way around.",
  },
  {
    id: "open-dropdown",
    title: 'Step 1: Tap "12 Styles" to Open the Theme Menu',
    summary:
      "See the glowing button highlighted at the top? That is your master style menu. Go ahead and click it right now to reveal all 12 Obsidian & Gold templates.",
    interactiveCue: "Click the glowing button above to continue automatically",
    actionHint:
      "Click the highlighted '12 Styles' button (or Menu icon on mobile) to open the theme dropdown.",
    desktopSelector: '[data-tour="edition-switcher-toggle"]',
    mobileSelector: '[data-tour="mobile-menu-trigger"]',
  },
  {
    id: "pick-theme",
    title: "Step 2: Pick Any Theme From This Menu",
    summary:
      "All 12 styles inside the glowing menu are ready to test live! Try clicking 'Sovereign Prism' (3D Logo Cube), 'Sovereign Bento', or 'Liquid Gold'. When you click one, this guide stays with you on the new page!",
    interactiveCue: "Click any theme card inside the highlighted dropdown",
    actionHint:
      "Accidentally closed the menu? Click 'Re-open Menu' below, or press 'Next Step' to continue.",
    desktopSelector: '[data-tour="edition-switcher-menu"], [data-tour="edition-switcher"]',
    mobileSelector: '[data-tour="mobile-edition-grid"], [data-tour="mobile-menu-trigger"]',
  },
  {
    id: "decide-theme",
    title: "How to Decide Which Theme Fits You Best",
    summary:
      "Not sure which of the 12 styles fits your brand or client pitch? Simply select your goal below and click any highlighted match — or open 'Compare All 12' anytime.",
    actionHint:
      "Choose your goal above to preview top matches, or press 'Next Step' to inspect projects.",
    includeMatcher: true,
    desktopSelector: '[data-tour="edition-switcher"]',
  },
  {
    id: "inspect-works",
    title: "Click Any Project Plate to See Full Details",
    summary:
      "Every design showcases the same 7 curated studio projects across eBooks, Websites, Web Apps, Native Apps, SEO, Branding, and Graphic Design. Click any project card or 'Inspect Dossier' to view deliverables and specs.",
    actionHint:
      "Try clicking a project card here, or press 'Next Step' to see the inquiry form.",
    desktopSelector: "#works, #specimens, #story-stack, #cli-stage, #tilt-gallery, #catalog",
    mobileSelector: "#works, #specimens, #story-stack, #cli-stage, #tilt-gallery, #catalog",
    scrollToSelector: "#works, #specimens, #story-stack, #cli-stage, #tilt-gallery, #catalog",
  },
  {
    id: "commission",
    title: "Ready? Send Your Project Brief Here",
    summary:
      "Every theme ends with this same Commission Builder. Pick the services you need, type a quick summary, and generate a ready-to-send email brief — your HAE Services logo and content stay synced across all 12 styles.",
    actionHint:
      "Need this guide again later? Click 'Platform Guide' in the bottom-left corner anytime.",
    desktopSelector: "#commission, #role-guide",
    mobileSelector: "#commission, #role-guide",
    scrollToSelector: "#commission, #role-guide",
  },
];

export function triggerPlatformTour(mode: "tour" | "matcher" = "tour") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_TOUR_EVENT, { detail: { mode } }));
}

export function PlatformTour() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [mode, setMode] = useState<"tour" | "matcher">("tour");
  const [selectedGoal, setSelectedGoal] = useState<string>(MATCHER_OPTIONS[0].id);
  const [spotlight, setSpotlight] = useState<SpotlightRect | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [switchedBanner, setSwitchedBanner] = useState<string | null>(null);
  const prevPathRef = useRef<string | null>(null);

  const isEditionRoute = useMemo(() => {
    if (!pathname) return false;
    return !pathname.startsWith("/works/");
  }, [pathname]);

  const currentStep = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];
  const currentEdition = useMemo(() => {
    if (pathname === "/") return ALL_EDITIONS[0];
    if (pathname === "/editions") return null;
    return ALL_EDITIONS.find((e) => e.href === pathname) ?? ALL_EDITIONS[0];
  }, [pathname]);

  const activeGoal =
    MATCHER_OPTIONS.find((m) => m.id === selectedGoal) ?? MATCHER_OPTIONS[0];

  const clearSessionTour = useCallback(() => {
    try {
      window.sessionStorage.removeItem(SESSION_ACTIVE_KEY);
    } catch {
      // ignore storage limits
    }
  }, []);

  const persistSessionTour = useCallback((nextOpen: boolean, nextStep: number) => {
    try {
      if (nextOpen) {
        window.sessionStorage.setItem(
          SESSION_ACTIVE_KEY,
          JSON.stringify({ stepIndex: nextStep })
        );
      } else {
        window.sessionStorage.removeItem(SESSION_ACTIVE_KEY);
      }
    } catch {
      // ignore storage limits
    }
  }, []);

  const markSeenAndClose = useCallback(() => {
    setOpen(false);
    setSpotlight(null);
    setSwitchedBanner(null);
    clearSessionTour();
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage limits
    }
  }, [clearSessionTour]);

  const openTourAt = useCallback(
    (nextMode: "tour" | "matcher", startStep = 0) => {
      setMode(nextMode);
      setStepIndex(startStep);
      setSwitchedBanner(null);
      setOpen(true);
      if (nextMode === "tour") {
        persistSessionTour(true, startStep);
      }
    },
    [persistSessionTour]
  );

  // Sync active tour step across route navigation & auto-open on first visit
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Check if tour was active prior to route change (e.g. client clicked a theme!)
    try {
      const savedSession = window.sessionStorage.getItem(SESSION_ACTIVE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession) as { stepIndex?: number };
        const savedStep = parsed.stepIndex ?? 0;
        if (prevPathRef.current && prevPathRef.current !== pathname) {
          // Client just clicked a theme inside the menu! Celebrate & advance to Step 4 ("decide-theme")
          const targetStep = savedStep <= 2 ? 3 : savedStep;
          const edLabel =
            pathname === "/editions"
              ? "All 12 Editions Gallery"
              : (ALL_EDITIONS.find((e) => e.href === pathname)?.fullLabel ?? "new edition");
          setSwitchedBanner(`Great job! You just switched to ${edLabel}.`);
          setMode("tour");
          setStepIndex(targetStep);
          setOpen(true);
          persistSessionTour(true, targetStep);
          prevPathRef.current = pathname;
          return;
        }
      }
    } catch {
      // ignore JSON errors
    }

    prevPathRef.current = pathname;

    const params = new URLSearchParams(window.location.search);
    if (params.get("tour") === "1") {
      openTourAt("tour", 0);
      return;
    }
    if (!isEditionRoute) return;

    try {
      const seen = window.localStorage.getItem(STORAGE_KEY);
      if (!seen) {
        const timer = window.setTimeout(() => {
          openTourAt("tour", 0);
        }, 700);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore storage errors
    }
  }, [pathname, isEditionRoute, openTourAt, persistSessionTour]);

  // Keep sessionStorage aligned as client steps through tour
  useEffect(() => {
    if (open && mode === "tour") {
      persistSessionTour(true, stepIndex);
    }
  }, [open, mode, stepIndex, persistSessionTour]);

  // Global event listener for tour replay
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ mode?: "tour" | "matcher" }>;
      openTourAt(custom.detail?.mode ?? "tour", 0);
    };
    window.addEventListener(OPEN_TOUR_EVENT, handler);
    return () => window.removeEventListener(OPEN_TOUR_EVENT, handler);
  }, [openTourAt]);

  // Auto-advance Step 2 ("open-dropdown") -> Step 3 ("pick-theme") when client clicks 12 Styles / Mobile Menu!
  useEffect(() => {
    if (!open || mode !== "tour" || currentStep.id !== "open-dropdown") return;
    const onSwitcherOpened = () => {
      window.setTimeout(() => {
        setStepIndex(2);
      }, 140);
    };
    window.addEventListener(SWITCHER_OPENED_EVENT, onSwitcherOpened);
    return () => window.removeEventListener(SWITCHER_OPENED_EVENT, onSwitcherOpened);
  }, [open, mode, currentStep.id]);

  // Measure target element rect for live spotlight highlight
  const updateSpotlight = useCallback(() => {
    if (typeof window === "undefined" || !open || mode !== "tour") {
      setSpotlight(null);
      return;
    }

    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);

    const selector = mobile
      ? currentStep.mobileSelector ?? currentStep.desktopSelector
      : currentStep.desktopSelector;

    if (!selector) {
      setSpotlight(null);
      return;
    }

    // Try comma-separated selectors in priority order so open dropdown wins over closed shell
    const candidates = selector.split(",").map((s) => s.trim());
    let target: HTMLElement | null = null;
    for (const sel of candidates) {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          target = el;
          break;
        }
      }
    }

    if (!target) {
      setSpotlight(null);
      return;
    }

    const rect = target.getBoundingClientRect();
    const top = Math.max(6, rect.top - 6);
    const bottom = Math.min(window.innerHeight - 8, rect.bottom + 6);
    const height = Math.max(36, bottom - top);
    const left = Math.max(6, rect.left - 6);
    const width = Math.min(window.innerWidth - left - 6, rect.width + 12);

    setSpotlight({ top, left, width, height });
  }, [open, mode, currentStep]);

  // Smooth-scroll target into view and watch DOM changes (for opening dropdowns!)
  useEffect(() => {
    if (!open || mode !== "tour") {
      setSpotlight(null);
      return;
    }

    const scrollSel = currentStep.scrollToSelector;
    if (scrollSel) {
      const target = document.querySelector<HTMLElement>(scrollSel);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (
      currentStep.id === "open-dropdown" ||
      currentStep.id === "pick-theme" ||
      currentStep.id === "decide-theme"
    ) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const t1 = window.setTimeout(updateSpotlight, 80);
    const t2 = window.setTimeout(updateSpotlight, 380);
    window.addEventListener("resize", updateSpotlight);
    window.addEventListener("scroll", updateSpotlight, { passive: true });
    window.addEventListener(SWITCHER_OPENED_EVENT, updateSpotlight);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", updateSpotlight);
      window.removeEventListener("scroll", updateSpotlight);
      window.removeEventListener(SWITCHER_OPENED_EVENT, updateSpotlight);
    };
  }, [open, mode, currentStep, updateSpotlight]);

  // Strict interaction lock: prevent closing on backdrop click; allow Left/Right arrows only
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode === "tour" && e.key === "ArrowRight") {
        if (stepIndex < TOUR_STEPS.length - 1) setStepIndex((i) => i + 1);
      } else if (mode === "tour" && e.key === "ArrowLeft") {
        if (stepIndex > 0) setStepIndex((i) => i - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, mode, stepIndex]);

  const cardPositionClass = useMemo(() => {
    if (mode === "matcher") {
      return "inset-x-4 top-1/2 mx-auto -translate-y-1/2 max-w-2xl";
    }
    if (isMobile) {
      return "inset-x-3 bottom-2.5 mx-auto max-w-md";
    }
    if (!spotlight) {
      return "inset-x-4 top-1/2 mx-auto -translate-y-1/2 max-w-xl";
    }
    // Keep top-right open dropdown completely unobstructed on desktop during pick-theme
    if (currentStep.id === "pick-theme") {
      return "bottom-6 left-6 max-w-md";
    }
    if (spotlight.top < 160) {
      return "bottom-6 right-6 max-w-lg";
    }
    return "bottom-6 right-6 max-w-lg";
  }, [mode, isMobile, spotlight, currentStep.id]);

  return (
    <>
      {/* Persistent Unobtrusive Guide Launcher Pill (Bottom-Left) */}
      {!open && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openTourAt("tour", 0)}
            aria-label="Open interactive platform walkthrough tutorial"
            className="pressable inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/60 bg-obsidian-deep/95 px-3.5 py-2 text-xs font-semibold text-gold-bright backdrop-blur-md hover:border-gold hover:bg-gold hover:text-obsidian-deep"
          >
            <Compass className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Platform Guide</span>
          </button>

          <button
            type="button"
            onClick={() => openTourAt("matcher", 0)}
            aria-label="Help me choose the right HAE Services portfolio theme"
            className="pressable hidden cursor-pointer items-center gap-1.5 rounded-full border hairline-gold bg-basalt/95 px-3 py-2 text-xs font-medium text-alabaster backdrop-blur-md hover:border-gold hover:text-gold-bright sm:inline-flex"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
            <span>Theme Finder</span>
          </button>
        </div>
      )}

      {/* Spotlight Overlay + Subtle Blur Lock (only during theme-selection steps 1-3) */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="HAE Services Platform Walkthrough & Theme Selector"
          className="pointer-events-none fixed inset-0 z-[60]"
        >
          {/* Light blur + lock on Steps 1-3; zero blur after client selects a theme (Steps 4-6) */}
          {spotlight && mode === "tour" ? (
            <>
              <div
                aria-hidden="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className={`pointer-events-auto fixed inset-0 transition-opacity duration-200 ${
                  stepIndex <= 2 && !switchedBanner
                    ? "bg-obsidian-deep/65 backdrop-blur-[3px]"
                    : "bg-obsidian-deep/45"
                }`}
                style={{
                  clipPath: `polygon(
                    0% 0%, 0% 100%, ${spotlight.left}px 100%,
                    ${spotlight.left}px ${spotlight.top}px,
                    ${spotlight.left + spotlight.width}px ${spotlight.top}px,
                    ${spotlight.left + spotlight.width}px ${spotlight.top + spotlight.height}px,
                    ${spotlight.left}px ${spotlight.top + spotlight.height}px,
                    ${spotlight.left}px 100%, 100% 100%, 100% 0%
                  )`,
                }}
              />
              {/* Pulsing Gold Spotlight Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none fixed rounded-[14px] border-2 border-gold-bright transition-all duration-200"
                style={{
                  top: `${spotlight.top}px`,
                  left: `${spotlight.left}px`,
                  width: `${spotlight.width}px`,
                  height: `${spotlight.height}px`,
                }}
              />
            </>
          ) : (
            <div
              aria-hidden="true"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className={`pointer-events-auto fixed inset-0 ${
                mode === "tour" && stepIndex <= 2 && !switchedBanner
                  ? "bg-obsidian-deep/65 backdrop-blur-[3px]"
                  : "bg-obsidian-deep/45"
              }`}
            />
          )}

          {/* Floating Guided Tutorial / Theme Finder Card */}
          <div
            className={`pointer-events-auto specimen-stage-enter fixed z-10 w-[calc(100vw-24px)] overflow-y-auto rounded-[22px] border hairline-gold bg-obsidian ${
              isMobile && mode === "tour" && currentStep.id === "pick-theme"
                ? "max-h-[34dvh] p-3.5"
                : "max-h-[82dvh] p-5 sm:p-6"
            } ${cardPositionClass}`}
          >
            {/* Top Mode Tabs + Single Skip Button */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule-subtle pb-3">
              <div className="inline-flex items-center gap-1 rounded-full border hairline-gold bg-obsidian-deep p-1">
                <button
                  type="button"
                  onClick={() => setMode("tour")}
                  className={`pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    mode === "tour"
                      ? "bg-gold text-obsidian-deep"
                      : "text-stone hover:text-alabaster"
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Step Guide</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("matcher")}
                  className={`pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    mode === "matcher"
                      ? "bg-gold text-obsidian-deep"
                      : "text-stone hover:text-alabaster"
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Theme Finder</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                {mode === "tour" && (
                  <span className="font-mono text-xs text-gold tabular">
                    Step {String(stepIndex + 1).padStart(2, "0")} /{" "}
                    {String(TOUR_STEPS.length).padStart(2, "0")}
                  </span>
                )}
              </div>
            </div>

            {mode === "tour" ? (
              <div className="mt-4">
                {switchedBanner && currentStep.id === "decide-theme" && (
                  <div className="mb-3 flex items-center gap-2 rounded-[12px] border border-success/40 bg-basalt px-3 py-2 text-xs font-medium text-success">
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span>{switchedBanner}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl leading-[1.15] text-alabaster sm:text-2xl">
                    {currentStep.title}
                  </h2>
                  {currentEdition && stepIndex === 0 && (
                    <span className="rounded-full border border-rule-subtle bg-basalt px-2.5 py-0.5 font-mono text-[11px] text-gold-bright">
                      Viewing: {currentEdition.fullLabel}
                    </span>
                  )}
                </div>

                {!(isMobile && currentStep.id === "pick-theme") && (
                  <p className="mt-2 text-xs leading-[1.6] text-stone sm:text-sm">
                    {currentStep.summary}
                  </p>
                )}

                {currentStep.interactiveCue && (
                  <div className="mt-2.5 flex items-center gap-2 rounded-[12px] border border-gold/60 bg-gold/10 px-3 py-2 text-xs font-semibold text-gold-bright">
                    <MousePointerClick
                      className="h-4 w-4 shrink-0 text-gold"
                      strokeWidth={1.85}
                    />
                    <span>{currentStep.interactiveCue}</span>
                  </div>
                )}

                {/* Inline Theme Matcher on Step 4 */}
                {currentStep.includeMatcher && (
                  <div className="mt-3.5 rounded-[16px] border hairline-gold bg-basalt p-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {MATCHER_OPTIONS.map((opt) => {
                        const active = opt.id === selectedGoal;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedGoal(opt.id)}
                            className={`pressable cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium ${
                              active
                                ? "border-gold bg-gold text-obsidian-deep font-semibold"
                                : "border-rule-subtle bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2 text-xs leading-[1.55] text-alabaster/90">
                      {activeGoal.reason}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeGoal.editionKeys.map((k) => {
                        const ed = getEditionByKey(k);
                        if (!ed) return null;
                        return (
                          <Link
                            key={k}
                            href={ed.href}
                            onClick={() => setSwitchedBanner(`Previewing ${ed.fullLabel}`)}
                            className="pressable inline-flex items-center gap-1 rounded-full border hairline-gold bg-obsidian-deep px-3 py-1 text-xs font-semibold text-gold-bright hover:border-gold hover:bg-gold hover:text-obsidian-deep"
                          >
                            <span>{ed.fullLabel}</span>
                            <ArrowUpRight className="h-3 w-3" strokeWidth={1.85} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!currentStep.includeMatcher && !(isMobile && currentStep.id === "pick-theme") && (
                  <div className="mt-2.5 rounded-[12px] border border-rule-subtle bg-obsidian-deep px-3.5 py-2 text-xs leading-[1.55] text-stone">
                    {currentStep.actionHint}
                  </div>
                )}

                {/* Progress Dots + Navigation Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-rule-subtle pt-3.5">
                  <div className="flex items-center gap-1.5">
                    {TOUR_STEPS.map((st, idx) => (
                      <button
                        key={st.id}
                        type="button"
                        aria-label={`Go to tour step ${idx + 1}`}
                        onClick={() => setStepIndex(idx)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${
                          idx === stepIndex ? "w-5 bg-gold" : "w-2 bg-graphite-hover"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={markSeenAndClose}
                      className="cursor-pointer rounded-full border border-rule-subtle px-3 py-1.5 text-xs font-medium text-stone hover:border-gold hover:text-alabaster"
                    >
                      Skip Tutorial
                    </button>

                    {currentStep.id === "pick-theme" && !isMobile && (
                      <button
                        type="button"
                        onClick={() => {
                          window.dispatchEvent(new CustomEvent(OPEN_SWITCHER_COMMAND));
                          window.setTimeout(updateSpotlight, 120);
                        }}
                        className="pressable cursor-pointer rounded-full border hairline-gold bg-basalt px-3 py-1.5 text-xs font-medium text-gold-bright hover:border-gold"
                      >
                        Re-open Menu
                      </button>
                    )}

                    {stepIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => setStepIndex((i) => i - 1)}
                        className="pressable inline-flex cursor-pointer items-center gap-1 rounded-full border hairline-gold bg-basalt px-3 py-1.5 text-xs font-medium text-alabaster hover:border-gold"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Back</span>
                      </button>
                    )}

                    {stepIndex < TOUR_STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setStepIndex((i) => i + 1)}
                        className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                      >
                        <span>{stepIndex === 0 ? "Start Tour" : "Next Step"}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Link
                          href="/editions"
                          onClick={markSeenAndClose}
                          className="pressable inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-basalt px-3 py-1.5 text-xs font-semibold text-gold-bright hover:border-gold"
                        >
                          <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>All 12 Gallery</span>
                        </Link>
                        <button
                          type="button"
                          onClick={markSeenAndClose}
                          className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Finish</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* DEDICATED INTERACTIVE THEME FINDER MODE */
              <div className="mt-4">
                <h2 className="font-display text-2xl leading-[1.12] text-alabaster">
                  Find Your Ideal HAE Services Edition
                </h2>
                <p className="mt-1.5 text-sm text-stone">
                  Select what best describes your brand or client pitch to see the
                  recommended portfolio templates right away:
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {MATCHER_OPTIONS.map((opt) => {
                    const active = opt.id === selectedGoal;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedGoal(opt.id)}
                        aria-pressed={active}
                        className={`pressable cursor-pointer rounded-[14px] border p-3 text-left transition-colors ${
                          active
                            ? "border-gold bg-gold/15"
                            : "border-rule-subtle bg-basalt hover:border-gold"
                        }`}
                      >
                        <div className="text-xs font-semibold text-alabaster">
                          {opt.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-stone-dim">
                          {opt.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-[16px] border hairline-gold bg-basalt p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-gold">
                      TOP MATCHES FOR {activeGoal.label.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] text-stone-dim">
                      Click any to open live
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-[1.6] text-stone">
                    {activeGoal.reason}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {activeGoal.editionKeys.map((k, idx) => {
                      const ed = getEditionByKey(k);
                      if (!ed) return null;
                      return (
                        <Link
                          key={k}
                          href={ed.href}
                          onClick={markSeenAndClose}
                          className={`pressable flex flex-col justify-between rounded-[12px] border p-3 transition-colors ${
                            idx === 0
                              ? "border-gold bg-gold text-obsidian-deep hover:bg-gold-bright"
                              : "hairline-gold bg-obsidian-deep text-alabaster hover:border-gold"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`font-mono text-[11px] ${
                                idx === 0 ? "text-obsidian-deep/80" : "text-gold"
                              }`}
                            >
                              {idx === 0 ? "BEST FIT" : `OPTION ${idx + 1}`}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                          </div>
                          <div className="mt-1.5 text-sm font-semibold">
                            {ed.fullLabel}
                          </div>
                          <div
                            className={`mt-0.5 text-[11px] ${
                              idx === 0 ? "text-obsidian-deep/80" : "text-stone-dim"
                            }`}
                          >
                            {ed.styleTags[0]}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                  <button
                    type="button"
                    onClick={() => openTourAt("tour", 0)}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-gold-bright hover:underline"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Start 6-Step Walkthrough</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/editions"
                      onClick={markSeenAndClose}
                      className="pressable inline-flex items-center gap-1.5 rounded-full border hairline-gold bg-basalt px-4 py-2 text-xs font-semibold text-alabaster hover:border-gold"
                    >
                      <LayoutGrid className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
                      <span>Compare All 12</span>
                    </Link>
                    <button
                      type="button"
                      onClick={markSeenAndClose}
                      className="pressable cursor-pointer rounded-full border hairline-gold bg-basalt px-4 py-2 text-xs font-semibold text-alabaster hover:border-gold hover:text-gold-bright"
                    >
                      Skip &amp; Unlock
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
