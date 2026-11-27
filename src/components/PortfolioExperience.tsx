"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Header } from "./Header";
import { OpeningFolio } from "./OpeningFolio";
import { SelectedWorks } from "./SelectedWorks";
import { DisciplineLedger } from "./DisciplineLedger";
import { MethodSection } from "./MethodSection";
import { CommissionComposer } from "./CommissionComposer";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { Footer } from "./Footer";
import type { CaseStudy, DisciplineId } from "@/data/portfolio";

export function PortfolioExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeDisciplineId, setActiveDisciplineId] =
    useState<DisciplineId>("ebooks");
  const [inspectedStudy, setInspectedStudy] = useState<CaseStudy | null>(null);
  const [briefDisciplines, setBriefDisciplines] = useState<DisciplineId[]>([
    "websites",
  ]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const plates = gsap.utils.toArray<HTMLElement>(".reveal-plate");
      plates.forEach((plate) => {
        gsap.fromTo(
          plate,
          { y: 18, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    },
    { scope: rootRef }
  );

  const scrollToCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) {
      setBriefDisciplines(disciplines);
    }
    setInspectedStudy(null);
    const el = document.getElementById("commission");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-obsidian text-alabaster">
      <Header onCommissionClick={() => scrollToCommission()} />

      <main>
        <OpeningFolio
          activeDisciplineId={activeDisciplineId}
          onSelectDiscipline={setActiveDisciplineId}
          onInspectCase={setInspectedStudy}
          onStartBrief={(id) => scrollToCommission(id ? [id] : undefined)}
        />

        <SelectedWorks onInspectCase={setInspectedStudy} />

        <DisciplineLedger
          onInspectCase={setInspectedStudy}
          onCommissionDiscipline={(id) => scrollToCommission([id])}
        />

        <MethodSection />

        <CommissionComposer preselectedDisciplines={briefDisciplines} />
      </main>

      <Footer />

      <CaseStudyDrawer
        study={inspectedStudy}
        onClose={() => setInspectedStudy(null)}
        onCommissionSimilar={(disciplines) => scrollToCommission(disciplines)}
      />
    </div>
  );
}
