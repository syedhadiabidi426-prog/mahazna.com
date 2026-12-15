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

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            const num = String(idx + 1).padStart(2, '0');
            return (
              <Reveal key={service.title} delay={(idx % 3) * 0.05}>
                <article className="card-zoom flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white transition-shadow duration-200 hover:shadow-lg">
                  <div className="relative h-48 overflow-hidden">
                    <SafeImage src={service.img} alt={service.title} className="h-full w-full" />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0B10]/75 via-[#0A0B10]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6251E8] shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646873] tabular-nums">
                      <span className="text-[#6251E8]">{num}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{service.tag}</span>
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#111318] sm:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#646873]">
                      {service.text}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E6E8EF] pt-4 text-xs font-medium text-[#111318]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#6251E8]"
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

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0A0B10] p-8 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7DF8]">
                  Ready to Ship?
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Need a tailored export or China import plan?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  Share your product specs, target Incoterms (FOB/CIF/CNF), or factory requirements
                  with our Karachi trade desk.
                </p>
              </div>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0B10] whitespace-nowrap transition-colors hover:bg-[#8B7DF8] hover:text-white"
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
