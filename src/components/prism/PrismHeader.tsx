"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PrismMark } from "./PrismMark";
import { EditionSwitcher } from "@/components/EditionSwitcher";
import { STUDIO_PROFILE } from "@/data/portfolio";

interface PrismHeaderProps {
  onCommissionClick: () => void;
}

const PRISM_NAV = [
  { href: "#works", label: "Work" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#method", label: "Method" },
  { href: "#commission", label: "Commission" },
];

export function PrismHeader({ onCommissionClick }: PrismHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
      <div className="flex h-[68px] items-center justify-between gap-4 rounded-[18px] border hairline-gold bg-basalt/90 px-4 backdrop-blur-md sm:px-6">
        <Link
          href="/prism"
          className="group flex shrink-0 items-center gap-3 text-alabaster"
          aria-label="HAE Services — Sovereign Prism Edition"
        >
          <PrismMark className="h-8 w-8 text-gold transition-colors duration-200 group-hover:text-gold-bright" />
          <span className="text-base font-semibold tracking-[-0.015em] whitespace-nowrap sm:text-lg">
            {STUDIO_PROFILE.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {PRISM_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-stone transition-colors duration-200 hover:text-gold-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <EditionSwitcher active="prism" shape="pill" />

          <button
            type="button"
            onClick={onCommissionClick}
            className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <button
          type="button"
          data-tour="mobile-menu-trigger"
          onClick={() =>
            setMobileOpen((open) => {
              const next = !open;
              if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
              return next;
            })
          }
          aria-expanded={mobileOpen}
          aria-controls="prism-mobile-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border hairline-gold bg-obsidian-deep text-alabaster hover:border-gold md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="prism-mobile-drawer"
          className="mt-2 rounded-[18px] border hairline-gold bg-basalt p-4 md:hidden"
        >
          <EditionSwitcher
            active="prism"
            shape="pill"
            mobile
            onNavigate={() => setMobileOpen(false)}
          />

          <nav aria-label="Mobile navigation" className="mt-3 flex flex-col gap-1">
            {PRISM_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-rule-subtle py-2.5 text-sm font-medium text-alabaster hover:text-gold-bright"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onCommissionClick();
            }}
            className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </header>
  );
}
