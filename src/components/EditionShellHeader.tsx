"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { PrismMark } from "./prism/PrismMark";
import { EditionSwitcher, type EditionKey } from "./EditionSwitcher";
import { STUDIO_PROFILE } from "@/data/portfolio";

interface NavItem {
  href: string;
  label: string;
}

interface EditionShellHeaderProps {
  active: EditionKey;
  editionSubtitle: string;
  navItems: NavItem[];
  ctaLabel: string;
  onCtaClick: () => void;
  styleVariant?: "sharp" | "pill" | "glass" | "brutal";
}

export function EditionShellHeader({
  active,
  editionSubtitle,
  navItems,
  ctaLabel,
  onCtaClick,
  styleVariant = "sharp",
}: EditionShellHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isPill = styleVariant === "pill" || styleVariant === "glass";
  const isGlass = styleVariant === "glass";
  const isBrutal = styleVariant === "brutal";

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (isPill) {
    return (
      <header className="sticky top-3 z-40 mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div
          className={`flex h-[68px] items-center justify-between gap-4 rounded-[18px] border hairline-gold px-4 sm:px-6 ${
            isGlass ? "liquid-glass" : "bg-basalt/90 backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 text-alabaster"
            aria-label={`HAE Services — ${editionSubtitle}`}
          >
            <PrismMark className="h-8 w-8 text-gold transition-colors group-hover:text-gold-bright" />
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold tracking-[-0.015em] whitespace-nowrap sm:text-lg">
                {STUDIO_PROFILE.brandName}
              </span>
              <span className="hidden font-mono text-[11px] text-gold sm:inline">
                {editionSubtitle}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => (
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
            <EditionSwitcher active={active} shape="pill" />
            <button
              type="button"
              onClick={onCtaClick}
              className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <button
            type="button"
            data-tour="mobile-menu-trigger"
            onClick={() =>
              setMobileOpen((v) => {
                const next = !v;
                if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
                return next;
              })
            }
            aria-expanded={mobileOpen}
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
          <div className="mt-2 rounded-[18px] border hairline-gold bg-basalt p-4 md:hidden">
            <EditionSwitcher
              active={active}
              shape="pill"
              mobile
              onNavigate={() => setMobileOpen(false)}
            />
            <nav aria-label="Mobile navigation" className="mt-3 flex flex-col gap-1">
              {navItems.map((item) => (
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
                onCtaClick();
              }}
              className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </header>
    );
  }

  return (
    <header
      className={`sticky top-0 z-40 bg-obsidian-deep/95 backdrop-blur-md ${
        isBrutal ? "border-b-2 border-gold" : "border-b hairline-gold"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 text-alabaster"
          aria-label={`HAE Services — ${editionSubtitle}`}
        >
          <BrandMark className="h-8 w-8 text-gold transition-colors group-hover:text-gold-bright" />
          <div className="flex items-baseline gap-2.5">
            <span
              className={`whitespace-nowrap text-lg tracking-[0.02em] sm:text-xl ${
                isBrutal ? "font-sans font-bold uppercase" : "font-sans font-semibold"
              }`}
            >
              {STUDIO_PROFILE.brandName}
            </span>
            <span className="hidden font-mono text-[11px] text-gold-muted sm:inline">
              {editionSubtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => (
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
          <EditionSwitcher
            active={active}
            shape={isBrutal ? "brutal" : "sharp"}
          />
          <button
            type="button"
            onClick={onCtaClick}
            className={`pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright ${
              isBrutal ? "border-2 border-obsidian-deep brutal-gold-sm" : ""
            }`}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <button
          type="button"
          data-tour="mobile-menu-trigger"
          onClick={() =>
            setMobileOpen((v) => {
              const next = !v;
              if (next) window.dispatchEvent(new CustomEvent("hae:switcher-opened"));
              return next;
            })
          }
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-basalt text-alabaster md:hidden ${
            isBrutal ? "border-2 border-gold" : "border hairline-gold"
          }`}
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
          className={`bg-obsidian-deep px-5 py-5 md:hidden ${
            isBrutal ? "border-t-2 border-gold" : "border-t hairline-gold"
          }`}
        >
          <EditionSwitcher
            active={active}
            shape={isBrutal ? "brutal" : "sharp"}
            mobile
            onNavigate={() => setMobileOpen(false)}
          />
          <nav aria-label="Mobile navigation" className="mt-3 flex flex-col gap-1">
            {navItems.map((item) => (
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
              onCtaClick();
            }}
            className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </header>
  );
}
