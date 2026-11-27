import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Footer } from "@/components/Footer";
import {
  CASE_STUDIES,
  STUDIO_PROFILE,
  getDisciplineById,
} from "@/data/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) {
    return { title: "Case Study Not Found — HBA Services" };
  }
  return {
    title: `${study.title} — HBA Services`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();

  const currentIdx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <div className="min-h-screen bg-obsidian text-alabaster">
      <header className="sticky top-0 z-40 border-b hairline-gold bg-obsidian-deep/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-alabaster hover:text-gold-bright"
          >
            <BrandMark className="h-8 w-8 text-gold" />
            <span className="font-display text-lg tracking-[0.04em] whitespace-nowrap sm:text-xl">
              {STUDIO_PROFILE.brandName}
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/#works"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-stone hover:text-gold-bright"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              <span>All Works</span>
            </Link>
            <Link
              href="/#commission"
              className="pressable inline-flex items-center gap-1.5 whitespace-nowrap bg-gold px-4 py-2 text-xs font-semibold text-obsidian-deep hover:bg-gold-bright sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>Commission Similar</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-8 border-b hairline-gold pb-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-gold tabular">
              <span>{study.plateNumber}</span>
              <span className="text-stone-dim">·</span>
              <span className="text-stone-dim">{study.specimenLabel}</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-normal leading-[1.05] tracking-[-0.025em] text-alabaster">
              {study.title}
            </h1>
            <p className="mt-3 text-base text-gold">{study.clientDescriptor}</p>
          </div>

          <p className="max-w-[54ch] text-base leading-[1.68] text-stone lg:justify-self-end">
            {study.headline}
          </p>
        </div>

        <figure className="mt-10 overflow-hidden border hairline-gold bg-obsidian-deep">
          <div className="aspect-[16/10] w-full">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t hairline-gold bg-basalt px-5 py-3.5 text-xs text-stone-dim">
            <span>{study.imageAlt}</span>
            <span className="font-mono text-gold tabular">{study.year}</span>
          </figcaption>
        </figure>

        <dl className="mt-10 grid grid-cols-1 border hairline-gold bg-basalt sm:grid-cols-3">
          {study.architectureSpecs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`p-6 ${
                idx < study.architectureSpecs.length - 1
                  ? "border-b hairline-gold sm:border-r sm:border-b-0"
                  : ""
              }`}
            >
              <dt className="font-mono text-xs text-stone-dim">{spec.label}</dt>
              <dd className="mt-2 font-display text-xl text-alabaster">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <section className="border hairline-gold bg-basalt p-7">
            <h2 className="font-display text-2xl font-normal text-alabaster">
              The Challenge
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-stone">
              {study.challenge}
            </p>
          </section>

          <section className="border hairline-gold bg-basalt p-7">
            <h2 className="font-display text-2xl font-normal text-alabaster">
              HBA Services Architecture
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-stone">
              {study.approach}
            </p>
          </section>

          <section className="border hairline-gold bg-basalt p-7">
            <h2 className="font-display text-2xl font-normal text-alabaster">
              Included Deliverables
            </h2>
            <ul className="mt-4 space-y-3">
              {study.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-[1.55] text-alabaster/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.75}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-rule-subtle pt-4">
              {study.disciplines.map((dId) => (
                <span
                  key={dId}
                  className="border hairline-gold bg-obsidian px-2.5 py-1 font-mono text-[11px] text-gold-bright"
                >
                  {getDisciplineById(dId).shortLabel}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Next Specimen Navigation */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t hairline-gold pt-10">
          <div>
            <span className="font-mono text-xs text-stone-dim">
              Next Specimen — {nextStudy.plateNumber}
            </span>
            <Link
              href={`/works/${nextStudy.slug}`}
              className="mt-1.5 block font-display text-2xl text-alabaster transition-colors hover:text-gold-bright sm:text-3xl"
            >
              {nextStudy.title} →
            </Link>
          </div>

          <Link
            href="/#commission"
            className="pressable inline-flex items-center gap-2 whitespace-nowrap bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright"
          >
            <span>Start a Commission Brief</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
