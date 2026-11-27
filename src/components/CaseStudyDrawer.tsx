"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import {
  getDisciplineById,
  type CaseStudy,
  type DisciplineId,
} from "@/data/portfolio";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onCommissionSimilar: (disciplines: DisciplineId[]) => void;
  variant?: "folio" | "prism";
}

export function CaseStudyDrawer({
  study,
  onClose,
  onCommissionSimilar,
  variant = "folio",
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isPrism = variant === "prism";
  const panelRadius = isPrism ? "sm:rounded-l-[28px]" : "";
  const boxRadius = isPrism ? "rounded-[18px]" : "";
  const pillRadius = isPrism ? "rounded-full" : "";
  const headingClass = isPrism
    ? "font-sans font-semibold tracking-[-0.02em]"
    : "font-display font-normal";

  useEffect(() => {
    if (!study) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-case-title"
      className="fixed inset-0 z-50 flex justify-end bg-obsidian-deep/85 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`specimen-stage-enter flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l hairline-gold bg-obsidian ${panelRadius}`}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b hairline-gold bg-obsidian-deep/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-gold tabular">
              {study.plateNumber}
            </span>
            <span className="text-xs text-stone-dim">
              {study.specimenLabel}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study dossier"
            className={`pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center border hairline-gold bg-basalt text-alabaster hover:border-gold hover:text-gold-bright ${pillRadius}`}
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 p-6 sm:p-8">
          <div className={`overflow-hidden border hairline-gold bg-obsidian-deep ${boxRadius}`}>
            <div className="aspect-[16/10] w-full">
              <img
                src={study.image}
                alt={study.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-7">
            <h2
              id="drawer-case-title"
              className={`${headingClass} text-3xl leading-[1.1] text-alabaster sm:text-4xl`}
            >
              {study.title}
            </h2>
            <p className="mt-2 text-sm text-gold">{study.clientDescriptor}</p>

            <p className="mt-5 text-base leading-[1.68] text-alabaster/90">
              {study.headline}
            </p>
          </div>

          <dl className={`mt-7 grid grid-cols-1 gap-3 border hairline-gold bg-basalt p-5 sm:grid-cols-3 ${boxRadius}`}>
            {study.architectureSpecs.map((spec) => (
              <div key={spec.label}>
                <dt className="font-mono text-[11px] text-stone-dim">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-alabaster">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-6 border-t border-rule-subtle pt-6">
            <div>
              <h3 className="font-mono text-xs text-gold">The Challenge</h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-stone">
                {study.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs text-gold">
                HAE Services Architecture
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-stone">
                {study.approach}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs text-gold">
                Included Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5">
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
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {study.disciplines.map((dId) => (
                <span
                  key={dId}
                  className={`border hairline-gold bg-basalt px-3 py-1 font-mono text-xs text-gold-bright ${pillRadius}`}
                >
                  {getDisciplineById(dId).title}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-4 border-t hairline-gold bg-obsidian-deep px-6 py-4 sm:px-8">
          <Link
            href={`/works/${study.slug}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-stone transition-colors hover:text-gold-bright"
          >
            <ExternalLink className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
            <span>Open Full Page</span>
          </Link>
          <button
            type="button"
            onClick={() => onCommissionSimilar(study.disciplines)}
            className={`pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-5 py-3 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright ${pillRadius}`}
          >
            <span>Commission a Similar Project</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}
