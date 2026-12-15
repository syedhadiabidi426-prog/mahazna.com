import { BadgeCheck, ClipboardCheck, FileCheck, Landmark } from 'lucide-react';
import { COMPLIANCE_ITEMS, KEY_METRICS } from '../data/mahaznaData';
import { Reveal } from './Reveal';

const ICON_MAP = {
  BadgeCheck,
  FileCheck,
  Landmark,
  ClipboardCheck,
};

export function ComplianceSection() {
  return (
    <section
      className="relative flex w-full items-center overflow-hidden border-t border-[#E6E8EF] bg-white py-16 text-[#111318] sm:py-20 lg:min-h-[640px] lg:py-24"
      aria-labelledby="trust-heading"
    >
      <div
        className="dot-matrix pointer-events-none absolute top-0 right-0 h-56 w-72 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Architectural Heading + Light PK ↔ CN Metrics Grid */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
              <span className="font-mono tabular-nums">04</span>
              <span className="h-[1px] w-8 bg-[#6251E8]" aria-hidden="true" />
              <span>Verified Compliance</span>
            </div>

            <h2
              id="trust-heading"
              className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#111318] md:text-4xl lg:text-5xl"
            >
              Regulatory Compliance &amp;{' '}
              <span className="text-[#6251E8]">Quality Assurance.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#646873]">
              Every order is documented, inspected and cleared the way customs, banks and buyers
              expect.
            </p>

            {/* Light 2x2 Architectural Metrics Panel */}
            <dl className="mt-9 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#F5F4FE] sm:grid-cols-2">
              {KEY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`border-[#E6E8EF] p-5 sm:p-6 ${
                    idx < KEY_METRICS.length - 1 ? 'border-b' : ''
                  } ${idx >= 2 ? 'sm:border-b-0' : ''} ${idx % 2 === 0 ? 'sm:border-r' : ''}`}
                >
                  <dd className="font-display text-xl font-bold tabular-nums text-[#111318] sm:text-2xl">
                    {metric.value}
                  </dd>
                  <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6251E8]">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right 2x2 Structured Compliance Dossier */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {COMPLIANCE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              const num = String(idx + 1).padStart(2, '0');
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#F7F8FC] p-7 transition-shadow duration-200 hover:bg-white hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E6E8EF] pb-5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6E8EF] bg-white text-[#6251E8]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#646873]">
                          {num}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[#111318]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#646873]">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
