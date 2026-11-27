import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-obsidian px-5 py-12 text-alabaster sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <Link href="/" className="inline-flex items-center gap-3">
          <BrandMark className="h-8 w-8 text-gold" />
          <span className="font-display text-xl tracking-[0.04em]">
            HAE Services
          </span>
        </Link>
      </div>

      <div className="mx-auto my-20 w-full max-w-[1440px] border hairline-gold bg-basalt p-8 sm:p-14">
        <span className="font-mono text-xs text-gold tabular">ERROR 404</span>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster">
          This folio plate does not exist.
        </h1>
        <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-stone">
          The page or case study you requested may have moved. Return to the HAE
          Services portfolio to explore all seven disciplines or start a new
          commission brief.
        </p>
        <Link
          href="/"
          className="pressable mt-8 inline-flex items-center gap-2 whitespace-nowrap bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Return to HAE Services</span>
        </Link>
      </div>

      <div className="mx-auto w-full max-w-[1440px] border-t border-rule-subtle pt-6 text-xs text-stone-dim">
        HAE Services — Publishing, Brand Identity &amp; Software Engineering House
      </div>
    </main>
  );
}
