import { PROCESS_STAGES, STUDIO_STANDARDS } from "@/data/portfolio";

export function MethodSection() {
  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="scroll-mt-24 bg-obsidian py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b hairline-gold pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <h2
            id="method-heading"
            className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster"
          >
            How Commissions Move
          </h2>
          <p className="max-w-[56ch] text-sm leading-[1.65] text-stone sm:text-base lg:justify-self-end">
            Whether shipping a flagship book, a full brand identity, or a
            multi-platform software product, every commission follows four
            verifiable stages with clear sign-off artifacts.
          </p>
        </div>

        {/* Sequential Four-Stage Rail */}
        <ol className="mt-12 grid grid-cols-1 border hairline-gold bg-basalt md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, index) => (
            <li
              key={stage.numeral}
              className={`reveal-plate flex flex-col justify-between p-6 sm:p-8 ${
                index < PROCESS_STAGES.length - 1
                  ? "border-b hairline-gold md:border-r lg:border-b-0"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-rule-subtle pb-4">
                  <span className="font-display text-2xl text-gold">
                    {stage.numeral}
                  </span>
                  <span className="font-mono text-[11px] text-stone-dim tabular">
                    STAGE {index + 1} / 4
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-normal leading-[1.18] text-alabaster">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-gold-bright">
                  {stage.focus}
                </p>
                <p className="mt-4 text-sm leading-[1.65] text-stone">
                  {stage.description}
                </p>
              </div>

              <div className="mt-8 border-t border-rule-subtle pt-4">
                <span className="block font-mono text-[11px] text-stone-dim">
                  Tangible Output
                </span>
                <span className="mt-1 block text-xs font-semibold text-alabaster">
                  {stage.artifact}
                </span>
              </div>
            </li>
          ))}
        </ol>

        {/* Operating Commitments Ledger */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t hairline-gold pt-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div>
            <h3 className="font-display text-3xl font-normal leading-[1.12] text-alabaster sm:text-4xl">
              Operating Commitments
            </h3>
            <p className="mt-4 max-w-[40ch] text-sm leading-[1.65] text-stone">
              No inflated vanity counters, no outsourced handoffs, and no locked
              templates — only accountable senior craft built to endure.
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {STUDIO_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="border hairline-gold bg-basalt p-6"
              >
                <dt className="font-display text-xl font-normal text-alabaster">
                  {item.title}
                </dt>
                <dd className="mt-3 text-sm leading-[1.65] text-stone">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
