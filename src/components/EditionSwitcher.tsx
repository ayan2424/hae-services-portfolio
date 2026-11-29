"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Compass, Grid2X2 } from "lucide-react";
import { triggerPlatformTour } from "@/components/PlatformTour";
import {
  ALL_EDITIONS,
  EDITION_CATEGORIES,
  FLAGSHIP_EDITIONS,
  getEditionByKey,
  type EditionKey,
} from "@/data/editions";

export type { EditionKey };

interface EditionSwitcherProps {
  active: EditionKey;
  shape?: "sharp" | "pill" | "brutal";
  mobile?: boolean;
  onNavigate?: () => void;
}

export const SWITCHER_OPENED_EVENT = "hae:switcher-opened";
export const OPEN_SWITCHER_COMMAND = "hae:open-switcher";

export function EditionSwitcher({
  active,
  shape = "sharp",
  mobile = false,
  onNavigate,
}: EditionSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isPill = shape === "pill";
  const isBrutal = shape === "brutal";
  const currentDef = getEditionByKey(active);
  const isNonFlagship = Boolean(currentDef && !currentDef.flagship);

  useEffect(() => {
    const onOpenCommand = () => setOpen(true);
    window.addEventListener(OPEN_SWITCHER_COMMAND, onOpenCommand);
    return () => window.removeEventListener(OPEN_SWITCHER_COMMAND, onOpenCommand);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent(SWITCHER_OPENED_EVENT));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  if (mobile) {
    return (
      <div
        role="group"
        data-tour="mobile-edition-grid"
        aria-label="Switch HAE Services portfolio edition"
        className={`space-y-2 ${
          isPill
            ? "rounded-[18px] border hairline-gold bg-obsidian-deep p-2"
            : isBrutal
              ? "border-2 border-gold bg-obsidian-deep p-2"
              : "border hairline-gold bg-basalt p-1.5"
        }`}
      >
        <div className="flex items-center justify-between px-1.5 py-1">
          <span className="font-mono text-[11px] text-gold tabular">
            12 Obsidian &amp; Gold Editions
          </span>
          <Link
            href="/editions"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gold-bright hover:underline"
          >
            <span>Compare All</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-1">
          {ALL_EDITIONS.map((ed) => {
            const isCurrent = ed.key === active;
            return isCurrent ? (
              <span
                key={ed.key}
                aria-current="page"
                className={`px-2 py-2 text-center text-xs font-semibold text-obsidian-deep bg-gold ${
                  isPill ? "rounded-[10px]" : ""
                }`}
              >
                {ed.code} · {ed.label}
              </span>
            ) : (
              <Link
                key={ed.key}
                href={ed.href}
                onClick={onNavigate}
                className={`px-2 py-2 text-center text-xs font-medium text-stone transition-colors hover:bg-obsidian hover:text-alabaster ${
                  isPill ? "rounded-[10px]" : ""
                }`}
              >
                {ed.code} · {ed.label}
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const shellClass = isPill
    ? "rounded-full border hairline-gold bg-obsidian-deep p-1"
    : isBrutal
      ? "border-2 border-gold bg-obsidian-deep p-0.5"
      : "border hairline-gold bg-basalt p-0.5";

  const itemRadius = isPill ? "rounded-full" : "";
  const menuRadius = isPill ? "rounded-[20px]" : "";

  return (
    <div ref={containerRef} data-tour="edition-switcher" className="relative inline-flex items-center">
      <div
        role="group"
        aria-label="Switch portfolio theme edition"
        className={`inline-flex items-center ${shellClass}`}
      >
        {FLAGSHIP_EDITIONS.map((ed) => {
          const isCurrent = ed.key === active;
          return isCurrent ? (
            <span
              key={ed.key}
              aria-current="page"
              className={`hidden whitespace-nowrap bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-bright xl:inline-flex ${itemRadius}`}
            >
              {ed.label}
            </span>
          ) : (
            <Link
              key={ed.key}
              href={ed.href}
              className={`hidden whitespace-nowrap px-2.5 py-1 text-xs font-medium text-stone transition-colors hover:text-alabaster xl:inline-flex ${itemRadius}`}
            >
              {ed.label}
            </Link>
          );
        })}

        <button
          type="button"
          data-tour="edition-switcher-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="menu"
          className={`pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-2.5 py-1 text-xs font-semibold transition-colors ${itemRadius} ${
            open || isNonFlagship || active === "editions"
              ? "bg-gold text-obsidian-deep"
              : "text-gold-bright hover:bg-gold/15"
          }`}
        >
          <Grid2X2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>
            {isNonFlagship && currentDef
              ? `${currentDef.label} · 12`
              : active === "editions"
                ? "All 12"
                : "12 Styles"}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          data-tour="edition-switcher-menu"
          aria-label="All 12 HAE Services portfolio editions"
          className={`specimen-stage-enter absolute top-full right-0 z-50 mt-2.5 w-[min(92vw,680px)] border ${
            isBrutal ? "border-2 border-gold brutal-gold" : "hairline-gold"
          } bg-obsidian-deep p-5 ${menuRadius}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-subtle pb-3.5">
            <div>
              <p className="text-sm font-semibold text-alabaster">
                HAE Services — 12 Obsidian &amp; Sovereign Gold Editions
              </p>
              <p className="mt-0.5 text-xs text-stone-dim">
                Same dark black &amp; brushed gold palette expressed across 12 distinct architectures.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerPlatformTour("tour");
                }}
                className={`pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border hairline-gold bg-basalt px-3 py-1.5 text-xs font-semibold text-gold-bright hover:border-gold ${itemRadius}`}
              >
                <Compass className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Guided Tour</span>
              </button>
              <Link
                href="/editions"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className={`pressable inline-flex items-center gap-1.5 whitespace-nowrap bg-gold px-3.5 py-1.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright ${itemRadius}`}
              >
                <span>Gallery &amp; Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EDITION_CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
              const items = ALL_EDITIONS.filter((e) => e.category === cat.id);
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="font-mono text-[11px] text-gold">
                    {cat.label}
                  </div>
                  <div className="space-y-1">
                    {items.map((ed) => {
                      const isCurrent = ed.key === active;
                      return (
                        <Link
                          key={ed.key}
                          href={ed.href}
                          role="menuitem"
                          onClick={() => {
                            setOpen(false);
                            onNavigate?.();
                          }}
                          className={`block border px-2.5 py-2 transition-colors ${
                            isPill ? "rounded-[12px]" : ""
                          } ${
                            isCurrent
                              ? "border-gold bg-gold/15 text-gold-bright"
                              : "border-rule-subtle bg-basalt text-alabaster hover:border-gold hover:bg-graphite"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold">
                              {ed.fullLabel}
                            </span>
                            <span className="font-mono text-[11px] text-gold-muted tabular">
                              {ed.code}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[11px] text-stone-dim">
                            {ed.styleTags.slice(0, 2).join(" · ")}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
