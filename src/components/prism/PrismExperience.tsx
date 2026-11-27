"use client";

import { useState } from "react";
import { PrismHeader } from "./PrismHeader";
import { PrismHero } from "./PrismHero";
import { PrismWorks } from "./PrismWorks";
import { PrismSections } from "./PrismSections";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import type { CaseStudy, DisciplineId } from "@/data/portfolio";

export function PrismExperience() {
  const [workFilter, setWorkFilter] = useState<"all" | DisciplineId>("all");
  const [inspectedStudy, setInspectedStudy] = useState<CaseStudy | null>(null);
  const [briefDisciplines, setBriefDisciplines] = useState<DisciplineId[]>([
    "websites",
  ]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleHeroPickDiscipline = (id: DisciplineId) => {
    setWorkFilter(id);
    scrollToSection("works");
  };

  const handleCommission = (disciplines?: DisciplineId[]) => {
    if (disciplines && disciplines.length > 0) {
      setBriefDisciplines(disciplines);
    }
    setInspectedStudy(null);
    scrollToSection("commission");
  };

  return (
    <div className="min-h-screen bg-obsidian-deep pt-1 pb-4 text-alabaster">
      <PrismHeader onCommissionClick={() => handleCommission()} />

      <main>
        <PrismHero
          activeDiscipline={workFilter}
          onPickDiscipline={handleHeroPickDiscipline}
          onStartProject={() => handleCommission()}
        />

        <PrismWorks
          filter={workFilter}
          onFilterChange={setWorkFilter}
          onInspectCase={setInspectedStudy}
        />

        <PrismSections
          onInspectCase={setInspectedStudy}
          onCommissionDiscipline={(id) => handleCommission([id])}
          briefDisciplines={briefDisciplines}
        />
      </main>

      <CaseStudyDrawer
        study={inspectedStudy}
        onClose={() => setInspectedStudy(null)}
        onCommissionSimilar={(disciplines) => handleCommission(disciplines)}
        variant="prism"
      />
    </div>
  );
}
