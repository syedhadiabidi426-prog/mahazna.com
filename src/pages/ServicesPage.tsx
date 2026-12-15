import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileCheck2,
  Globe2,
  PackageCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SERVICES } from '../data/mahaznaData';

const SERVICE_ICONS = {
  Globe2,
  Factory,
  ClipboardCheck,
  FileCheck2,
  PackageCheck,
};

export function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trade Lifecycle Solutions"
        title="Our Services"
        text="We go beyond buying and selling—we manage the complete trade lifecycle so your shipments arrive on time and on budget."
      />

      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            const num = String(idx + 1).padStart(2, '0');
            return (
              <Reveal key={service.title} delay={(idx % 3) * 0.06}>
                <article className="card-zoom flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121418] transition-colors hover:border-white/20">
                  <div className="relative h-48 overflow-hidden">
                    <SafeImage src={service.img} alt={service.title} className="h-full w-full" />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#121418] via-[#121418]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A0B0D]/90 text-[#E5383B] ring-1 ring-white/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF] tabular-nums">
                      <span className="text-[#E5383B]">{num}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{service.tag}</span>
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white">
                      {service.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
                      {service.text}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs font-medium text-[#D1D5DB]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#E5383B]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.18}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-8 text-[#0A0B0D]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5383B]">
                  Ready to Ship?
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#0A0B0D]">
                  Need a tailored export or China import plan?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  Share your product specs, target Incoterms (FOB/CIF/CNF), or factory requirements
                  with our Karachi trade desk.
                </p>
              </div>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#E5383B] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C8282B]"
              >
                <span>Request Trade Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
