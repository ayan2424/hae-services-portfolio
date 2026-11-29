"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, SlidersHorizontal } from "lucide-react";
import { EditionShellHeader } from "@/components/EditionShellHeader";
import { Footer } from "@/components/Footer";
import { triggerPlatformTour } from "@/components/PlatformTour";
import {
  ALL_EDITIONS,
  EDITION_CATEGORIES,
  ROLE_RECOMMENDATIONS,
  getEditionByKey,
  type EditionCategoryId,
} from "@/data/editions";
import { STUDIO_PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#catalog", label: "12 Editions" },
  { href: "#role-guide", label: "Role Guide" },
  { href: "/", label: "Editorial Folio" },
  { href: "/prism", label: "Sovereign Prism" },
];

export function EditionsGallery() {
  const [category, setCategory] = useState<EditionCategoryId | "all">("all");

  const visibleEditions =
    category === "all"
      ? ALL_EDITIONS
      : ALL_EDITIONS.filter((e) => e.category === category);

  return (
      <div id="top" className="min-h-screen bg-obsidian-deep text-alabaster">
        <EditionShellHeader
          active="editions"
          editionSubtitle="12-Edition Showcase"
          navItems={NAV_ITEMS}
          ctaLabel="Editorial Folio"
          onCtaClick={() => {
            window.location.href = "/";
          }}
          styleVariant="sharp"
        />

        <main className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          {/* GALLERY HEADER */}
          <section className="border-b hairline-gold pb-10">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border hairline-gold bg-obsidian p-2">
                <img
                  src="/images/client-logo-alpha.png"
                  alt="HAE Services emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs text-gold">
                  {STUDIO_PROFILE.brandName} · Complete Obsidian &amp; Sovereign Gold Collection
                </p>
                <p className="text-xs text-stone-dim">
                  One locked dark-black and brushed-gold palette expressed across 12 interactive architectures
                </p>
              </div>
            </div>

            <h1 className="mt-7 max-w-[20ch] font-display text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[1.03] tracking-[-0.025em] text-alabaster">
              Twelve bespoke editions, one sovereign material language.
            </h1>

            <p className="mt-5 max-w-[62ch] text-base leading-[1.68] text-stone">
              Compare every major portfolio discipline — from Archival Editorial,
              Swiss Exposed Grid, and Liquid Gold Glassmorphism to Gold
              Neobrutalism, Bento Modules, Sticky Scrollytelling, Interactive
              CLI, Studio OS, and 3D Spatial Desk — all built with zero template
              bloat and sharing your single editable data source.
            </p>

            {/* Quick Concierge Actions + Category Filters */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => triggerPlatformTour("tour")}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-5 py-2.5 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:text-sm"
              >
                <Compass className="h-4 w-4" strokeWidth={1.8} />
                <span>Start Step-by-Step Guide</span>
              </button>
              <button
                type="button"
                onClick={() => triggerPlatformTour("matcher")}
                className="pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border hairline-gold bg-basalt px-5 py-2.5 text-xs font-semibold text-gold-bright hover:border-gold sm:text-sm"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
                <span>Help Me Choose a Theme</span>
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter editions by design category"
              className="mt-5 flex flex-wrap gap-2"
            >
              {EDITION_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                const count =
                  cat.id === "all"
                    ? ALL_EDITIONS.length
                    : ALL_EDITIONS.filter((e) => e.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={`pressable cursor-pointer whitespace-nowrap border px-4 py-2 text-xs font-semibold sm:text-sm ${
                      active
                        ? "border-gold bg-gold text-obsidian-deep"
                        : "hairline-gold bg-basalt text-stone hover:border-gold hover:text-alabaster"
                    }`}
                  >
                    {cat.label}{" "}
                    <span className="font-mono text-[11px] opacity-80 tabular">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 12-EDITION MASTER CATALOG */}
          <section
            id="catalog"
            aria-labelledby="catalog-heading"
            className="mt-10 scroll-mt-24"
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2
                id="catalog-heading"
                className="font-display text-2xl text-alabaster sm:text-3xl"
              >
                Live Portfolio Editions
              </h2>
              <span className="font-mono text-xs text-gold tabular">
                Showing {visibleEditions.length} of {ALL_EDITIONS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleEditions.map((ed) => (
                <article
                  key={ed.key}
                  className="specimen-card flex flex-col justify-between border hairline-gold bg-basalt p-5 transition-colors hover:border-gold"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3">
                      <span className="font-mono text-xs text-gold tabular">
                        EDITION {ed.code} · {ed.categoryLabel}
                      </span>
                      {ed.flagship && (
                        <span className="border hairline-gold bg-gold/15 px-2 py-0.5 font-mono text-[11px] text-gold-bright">
                          Flagship
                        </span>
                      )}
                    </div>

                    <Link
                      href={ed.href}
                      className="block overflow-hidden border border-rule-subtle bg-obsidian-deep"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={ed.previewImage}
                          alt={ed.previewAlt}
                          className="specimen-image h-full w-full object-cover"
                        />
                      </div>
                    </Link>

                    <h3 className="mt-5 font-display text-2xl text-alabaster">
                      {ed.fullLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-stone">
                      {ed.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {ed.styleTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-rule-subtle bg-obsidian-deep px-2.5 py-1 font-mono text-[11px] text-gold-bright"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-rule-subtle pt-4">
                    <p className="text-xs text-stone-dim">
                      <span className="text-stone">Ideal for:</span> {ed.bestFor}
                    </p>
                    <Link
                      href={ed.href}
                      className="pressable mt-4 flex w-full items-center justify-between bg-gold px-4 py-3 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:text-sm"
                    >
                      <span>Launch {ed.fullLabel}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 6: CLIENT & ROLE RECOMMENDATION GUIDE */}
          <section
            id="role-guide"
            aria-labelledby="role-guide-heading"
            className="mt-16 scroll-mt-24 border-t hairline-gold pt-12"
          >
            <div className="max-w-[64ch]">
              <h2
                id="role-guide-heading"
                className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] text-alabaster"
              >
                Which Edition Fits Each Pitch?
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-stone">
                Share a direct edition URL tailored to the exact client you are
                presenting to — every link preserves HAE Services&apos; Obsidian
                &amp; Sovereign Gold identity, client emblem, and commission
                composer.
              </p>
            </div>

            <div className="mt-8 divide-y divide-rule-subtle border hairline-gold bg-obsidian">
              {ROLE_RECOMMENDATIONS.map((rec) => (
                <div
                  key={rec.role}
                  className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_auto] lg:items-center"
                >
                  <div>
                    <h3 className="font-sans text-base font-semibold text-alabaster">
                      {rec.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-gold">
                      {rec.combination}
                    </p>
                  </div>

                  <p className="text-sm leading-[1.6] text-stone">
                    {rec.rationale}
                  </p>

                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {rec.editionKeys.map((k) => {
                      const target = getEditionByKey(k);
                      if (!target) return null;
                      return (
                        <Link
                          key={k}
                          href={target.href}
                          className="pressable inline-flex items-center gap-1 whitespace-nowrap border hairline-gold bg-basalt px-3.5 py-2 text-xs font-semibold text-gold-bright hover:border-gold hover:bg-gold hover:text-obsidian-deep"
                        >
                          <span>{target.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
  );
}
