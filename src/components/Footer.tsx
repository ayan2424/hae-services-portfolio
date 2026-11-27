import { BrandMark } from "./BrandMark";
import { DISCIPLINES, STUDIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-obsidian-deep text-alabaster">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b hairline-gold pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <BrandMark className="h-9 w-9 text-gold" />
              <span className="font-display text-2xl tracking-[0.04em] text-alabaster sm:text-3xl">
                {STUDIO_PROFILE.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-[52ch] text-sm leading-[1.65] text-stone">
              {STUDIO_PROFILE.positioningLine}. One unified studio across
              editorial publishing, brand systems, graphic design, custom
              software, and technical search growth.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={`mailto:${STUDIO_PROFILE.email}`}
              className="font-display text-xl text-gold transition-colors hover:text-gold-bright sm:text-2xl"
            >
              {STUDIO_PROFILE.email}
            </a>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone">
              {DISCIPLINES.map((d) => (
                <a
                  key={d.id}
                  href="#disciplines"
                  className="whitespace-nowrap transition-colors hover:text-gold-bright"
                >
                  {d.shortLabel}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-dim">
          <span>
            &copy; {new Date().getFullYear()} {STUDIO_PROFILE.brandName}. All
            rights reserved.
          </span>
          <span>
            Curated showcase works are illustrative studio specimens ready to
            swap in <code className="text-stone">src/data/portfolio.ts</code>.
          </span>
        </div>
      </div>
    </footer>
  );
}
