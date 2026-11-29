"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { EditionSwitcher } from "./EditionSwitcher";
import { STUDIO_PROFILE } from "@/data/portfolio";

interface HeaderProps {
  onCommissionClick: () => void;
}

const NAV_LINKS = [
  { href: "#works", label: "Selected Works" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#method", label: "Method" },
  { href: "#commission", label: "Commission" },
];

export function Header({ onCommissionClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b hairline-gold bg-obsidian-deep/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 text-alabaster focus-visible:outline-gold-bright"
          aria-label="HAE Services Home"
        >
          <BrandMark className="h-8 w-8 text-gold transition-colors duration-200 group-hover:text-gold-bright" />
          <span className="font-display text-lg font-medium tracking-[0.04em] whitespace-nowrap sm:text-xl">
            {STUDIO_PROFILE.brandName}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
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
          <EditionSwitcher active="folio" shape="sharp" />

          <button
            type="button"
            onClick={onCommissionClick}
            className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>Book a Discovery Call</span>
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
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center border hairline-gold bg-basalt text-alabaster hover:border-gold md:hidden"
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
          id="mobile-nav-drawer"
          className="border-t hairline-gold bg-obsidian-deep px-5 py-5 md:hidden"
        >
          <EditionSwitcher
            active="folio"
            shape="sharp"
            mobile
            onNavigate={() => setMobileOpen(false)}
          />
          <nav aria-label="Mobile navigation" className="mt-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-rule-subtle py-2.5 text-sm font-medium text-alabaster transition-colors hover:text-gold-bright"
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
            className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-gold px-5 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>Book a Discovery Call</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </header>
  );
}
