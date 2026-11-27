"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Mail,
  RotateCcw,
} from "lucide-react";
import {
  DISCIPLINES,
  STUDIO_PROFILE,
  getDisciplineById,
  type DisciplineId,
} from "@/data/portfolio";

interface CommissionComposerProps {
  preselectedDisciplines: DisciplineId[];
  variant?: "folio" | "prism";
}

const ENGAGEMENT_SCOPES = [
  "Single Discipline",
  "Multi-Discipline Launch",
  "Enterprise Partner",
  "Ongoing Retainer",
] as const;

const TIMELINES = [
  "Immediate (2–4 weeks)",
  "Standard (1–2 months)",
  "Quarterly Roadmap",
  "Flexible",
] as const;

const CALL_WINDOWS = [
  "Morning (09:00–12:00)",
  "Midday (12:00–16:00)",
  "Evening (16:00–19:00)",
] as const;

interface SubmittedBrief {
  name: string;
  email: string;
  organization: string;
  disciplines: DisciplineId[];
  scope: string;
  timeline: string;
  callWindow: string;
  notes: string;
  referenceId: string;
}

export function CommissionComposer({
  preselectedDisciplines,
  variant = "folio",
}: CommissionComposerProps) {
  const isPrism = variant === "prism";
  const boxRadius = isPrism ? "rounded-[18px]" : "";
  const inputRadius = isPrism ? "rounded-[12px]" : "";
  const pillRadius = isPrism ? "rounded-full" : "";
  const headingFont = isPrism
    ? "font-sans font-medium tracking-[-0.025em]"
    : "font-display font-normal tracking-[-0.02em]";
  const [selectedDisciplines, setSelectedDisciplines] = useState<
    DisciplineId[]
  >(preselectedDisciplines.length > 0 ? preselectedDisciplines : ["websites"]);
  const [scope, setScope] = useState<string>(ENGAGEMENT_SCOPES[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [callWindow, setCallWindow] = useState<string>(CALL_WINDOWS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedBrief | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedDisciplines.length > 0) {
      setSelectedDisciplines(preselectedDisciplines);
      setSubmitted(null);
    }
  }, [preselectedDisciplines]);

  const toggleDiscipline = (id: DisciplineId) => {
    setSelectedDisciplines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => {
      const next = { ...prev };
      delete next.disciplines;
      return next;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const formatPlainBrief = (brief: SubmittedBrief) => {
    const names = brief.disciplines
      .map((id) => getDisciplineById(id).title)
      .join(", ");
    return [
      `HAE Services — Commission Brief (${brief.referenceId})`,
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      brief.organization ? `Organization / Title: ${brief.organization}` : null,
      `Disciplines: ${names}`,
      `Engagement Scope: ${brief.scope}`,
      `Target Timeline: ${brief.timeline}`,
      `Preferred Call Window: ${brief.callWindow}`,
      `Project Summary: ${brief.notes}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(formatPlainBrief(submitted));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (selectedDisciplines.length === 0) {
      nextErrors.disciplines =
        "Select at least one HAE Services discipline so we route your brief to the right lead.";
    }
    if (name.trim().length < 2) {
      nextErrors.name = "Enter your full name to personalize your commission dossier.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid work or personal email so we can reply directly.";
    }
    if (notes.trim().length < 18) {
      nextErrors.notes =
        "Share at least a brief sentence describing what you are building, publishing, or scaling.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      const code = `HAE-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      setSubmitted({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        disciplines: selectedDisciplines,
        scope,
        timeline,
        callWindow,
        notes: notes.trim(),
        referenceId: code,
      });
      setSubmitting(false);
    }, 360);
  };

  const mailtoHref = submitted
    ? `mailto:${STUDIO_PROFILE.email}?subject=${encodeURIComponent(
        `Commission Inquiry (${submitted.referenceId}) — ${submitted.name}`
      )}&body=${encodeURIComponent(formatPlainBrief(submitted))}`
    : `mailto:${STUDIO_PROFILE.email}?subject=${encodeURIComponent(
        "Project Inquiry — HAE Services"
      )}`;

  return (
    <section
      id="commission"
      aria-labelledby="commission-heading"
      className={isPrism ? "scroll-mt-24 bg-obsidian py-12 sm:py-14 lg:py-16" : "scroll-mt-24 folio-void py-20 sm:py-24 lg:py-28"}
    >
      <div className={isPrism ? "mx-auto px-5 sm:px-8 lg:px-10" : "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Left Direct Executive Channel */}
          <div className="flex flex-col justify-between">
            <div>
              <h2
                id="commission-heading"
                className={`${headingFont} text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.06] text-alabaster`}
              >
                Begin a Commission
              </h2>

              <p className="mt-5 max-w-[46ch] text-base leading-[1.65] text-stone">
                For founders, publishing authors, and enterprise teams ready to
                build across one or several disciplines — compose a structured
                project brief or reach the studio directly by email.
              </p>

              {/* Direct Email Plate */}
              <div className={`mt-9 border hairline-gold bg-basalt p-6 ${boxRadius}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-gold">
                    Direct Studio Desk
                  </span>
                  <span className="text-xs text-stone-dim">
                    {STUDIO_PROFILE.responseCommitment}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule-subtle pt-4">
                  <a
                    href={`mailto:${STUDIO_PROFILE.email}`}
                    className={`${isPrism ? "font-sans font-semibold tracking-[-0.015em]" : "font-display"} break-all text-base text-alabaster transition-colors hover:text-gold-bright sm:text-xl`}
                  >
                    {STUDIO_PROFILE.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border hairline-gold bg-obsidian px-3.5 py-2 text-xs font-semibold text-gold hover:border-gold hover:bg-gold-tint ${pillRadius}`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                        <span className="text-success">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-xs text-stone-dim">
                  {STUDIO_PROFILE.emailNote}
                </p>
              </div>

              {/* Discovery Call Window Selector */}
              <div className={`mt-6 border hairline-gold bg-basalt p-6 ${boxRadius}`}>
                <div className="flex items-center gap-2 text-xs font-mono text-gold">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Preferred Discovery Call Window</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {CALL_WINDOWS.map((win) => {
                    const active = callWindow === win;
                    return (
                      <button
                        key={win}
                        type="button"
                        onClick={() => setCallWindow(win)}
                        aria-pressed={active}
                        className={`pressable cursor-pointer border px-3 py-2.5 text-left text-xs font-medium ${inputRadius} ${
                          active
                            ? "border-gold bg-gold text-obsidian-deep font-semibold"
                            : "border-rule-subtle bg-obsidian text-stone hover:border-gold hover:text-alabaster"
                        }`}
                      >
                        {win}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-rule-subtle pt-5 text-xs leading-[1.6] text-stone-dim">
              All inquiries are handled confidentially. NDA templates available
              immediately upon request for enterprise software and unpublished
              manuscripts.
            </div>
          </div>

          {/* Right Interactive Project Brief Builder */}
          <div className={`border hairline-gold ${isPrism ? "bg-basalt" : "bg-obsidian"} p-6 sm:p-9 lg:p-10 ${boxRadius}`}>
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="specimen-stage-enter flex h-full flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline-gold pb-5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-success">
                      <Check className="h-4 w-4" strokeWidth={2} />
                      <span>COMMISSION DOSSIER COMPOSED</span>
                    </span>
                    <span className="font-mono text-xs text-gold tabular">
                      {submitted.referenceId}
                    </span>
                  </div>

                  <h3 className={`mt-6 ${headingFont} text-3xl text-alabaster`}>
                    Ready to dispatch, {submitted.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-stone">
                    Your structured project brief is formatted below. Send it
                    directly via your mail client or copy the dossier to paste
                    into Slack, WhatsApp, or email.
                  </p>

                  <dl className={`mt-6 space-y-3 border hairline-gold bg-obsidian p-5 text-sm ${inputRadius}`}>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-rule-subtle pb-2.5">
                      <dt className="text-stone-dim">Disciplines</dt>
                      <dd className="text-right font-medium text-alabaster">
                        {submitted.disciplines
                          .map((id) => getDisciplineById(id).shortLabel)
                          .join(" · ")}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-rule-subtle pb-2.5">
                      <dt className="text-stone-dim">Scope &amp; Timeline</dt>
                      <dd className="text-right font-medium text-alabaster">
                        {submitted.scope} · {submitted.timeline}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-rule-subtle pb-2.5">
                      <dt className="text-stone-dim">Call Window</dt>
                      <dd className="text-right font-medium text-gold">
                        {submitted.callWindow}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-dim">Brief Summary</dt>
                      <dd className="mt-1.5 leading-[1.6] text-stone">
                        {submitted.notes}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className={`pressable inline-flex items-center gap-2 whitespace-nowrap bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright ${pillRadius}`}
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                    <span>Open in Email Client</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className={`pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border hairline-gold bg-obsidian px-5 py-3.5 text-sm font-medium text-alabaster hover:border-gold hover:bg-gold-tint ${pillRadius}`}
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-4 w-4 text-success" strokeWidth={2} />
                        <span className="text-success">Dossier Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-gold" strokeWidth={1.6} />
                        <span>Copy Brief Text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-3.5 text-sm text-stone hover:text-alabaster"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
                    <span>Edit Brief</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      id="disciplines-group-label"
                      className="text-sm font-semibold text-alabaster"
                    >
                      Disciplines Required
                    </span>
                    <span className="font-mono text-xs text-stone-dim tabular">
                      {selectedDisciplines.length} selected
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-labelledby="disciplines-group-label"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {DISCIPLINES.map((d) => {
                      const active = selectedDisciplines.includes(d.id);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => toggleDiscipline(d.id)}
                          aria-pressed={active}
                          className={`pressable cursor-pointer whitespace-nowrap border px-3.5 py-2 text-xs font-medium sm:text-sm ${pillRadius} ${
                            active
                              ? "border-gold bg-gold text-obsidian-deep font-semibold"
                              : "border-rule-subtle bg-obsidian-deep text-stone hover:border-gold hover:text-alabaster"
                          }`}
                        >
                          {d.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                  {errors.disciplines && (
                    <p role="alert" className="mt-2 text-xs text-danger">
                      {errors.disciplines}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-scope"
                      className="block text-sm font-medium text-alabaster"
                    >
                      Engagement Scope
                    </label>
                    <select
                      id="brief-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className={`mt-2 w-full border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm text-alabaster focus:border-gold-bright focus:outline-none ${inputRadius}`}
                    >
                      {ENGAGEMENT_SCOPES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-timeline"
                      className="block text-sm font-medium text-alabaster"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="brief-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className={`mt-2 w-full border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm text-alabaster focus:border-gold-bright focus:outline-none ${inputRadius}`}
                    >
                      {TIMELINES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-sm font-medium text-alabaster"
                    >
                      Your Name
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      placeholder="Amina Rahman"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm text-alabaster placeholder:text-stone-dim focus:border-gold-bright focus:outline-none ${inputRadius}`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-danger">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-sm font-medium text-alabaster"
                    >
                      Work Email
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      placeholder="amina@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm text-alabaster placeholder:text-stone-dim focus:border-gold-bright focus:outline-none ${inputRadius}`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-danger">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-org"
                    className="block text-sm font-medium text-alabaster"
                  >
                    Company, Brand, or Publication Title{" "}
                    <span className="font-normal text-stone-dim">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="brief-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Meridian Press / Enterprise Division"
                    className={`mt-2 w-full border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm text-alabaster placeholder:text-stone-dim focus:border-gold-bright focus:outline-none ${inputRadius}`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block text-sm font-medium text-alabaster"
                  >
                    Project Objectives &amp; Context
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (errors.notes)
                        setErrors((prev) => ({ ...prev, notes: "" }));
                    }}
                    placeholder="Describe your product, publication, brand goals, or technical challenges..."
                    aria-invalid={Boolean(errors.notes)}
                    className={`mt-2 w-full resize-y border hairline-gold bg-obsidian-deep px-3.5 py-3 text-sm leading-[1.6] text-alabaster placeholder:text-stone-dim focus:border-gold-bright focus:outline-none ${inputRadius}`}
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 text-xs text-danger">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-5">
                  <span className="text-xs text-stone-dim">
                    Call window:{" "}
                    <strong className="font-medium text-alabaster">
                      {callWindow}
                    </strong>
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`pressable inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian-deep hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60 ${pillRadius}`}
                  >
                    <span>
                      {submitting
                        ? "Preparing Dossier…"
                        : "Prepare Commission Brief"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
