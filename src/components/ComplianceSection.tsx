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
      className="bg-white py-20 text-[#0A0B0D] lg:py-28"
      aria-labelledby="trust-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5383B]">
                Verified Compliance
              </p>
              <h2
                id="trust-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0A0B0D] md:text-5xl"
              >
                Regulatory Compliance &amp; Quality Assurance
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#4B5563]">
                Every order is documented, inspected and cleared the way customs, banks and buyers
                expect.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COMPLIANCE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-7 transition-shadow duration-200 hover:shadow-md">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0B0D] text-[#E5383B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[#0A0B0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <dl className="mt-12 grid overflow-hidden rounded-2xl bg-[#0A0B0D] text-white sm:grid-cols-2 lg:grid-cols-4">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-b border-white/10 px-6 py-7 text-center last:border-b-0 sm:border-r sm:even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"
              >
                <dd className="font-display text-2xl font-bold tabular-nums text-white md:text-3xl">
                  {metric.value}
                </dd>
                <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5383B]">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
