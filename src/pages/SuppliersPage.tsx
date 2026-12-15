import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { COMPANY, SUPPLIER_NETWORKS } from '../data/mahaznaData';

export function SuppliersPage() {
  const regions = [SUPPLIER_NETWORKS.pakistan, SUPPLIER_NETWORKS.china];

  return (
    <>
      <PageHeader
        eyebrow="Regional Supply Networks"
        title="Our Supplier Network"
        text="Strong trade depends on reliable partners. We work exclusively with vetted manufacturers and suppliers who share our commitment to quality, ethical practices, and timely delivery."
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {regions.map((region, idx) => (
            <Reveal key={region.title} delay={idx * 0.08}>
              <article className="card-zoom flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white">
                <SafeImage
                  src={region.img}
                  alt={region.title}
                  className="aspect-[16/9] w-full"
                />

                <div className="flex flex-1 flex-col p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                    {region.badge}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#111318] md:text-3xl">
                    {region.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#646873] sm:text-base">
                    {region.text}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#E6E8EF] pt-5 text-sm leading-relaxed text-[#646873]">
                    {region.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6251E8]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646873]">
                      Key Manufacturing &amp; Sourcing Hubs
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {region.cities.map((city) => (
                        <li
                          key={city}
                          className="flex items-center gap-2 rounded-xl border border-[#E6E8EF] bg-[#F5F6FA] px-4 py-2.5 text-sm font-semibold text-[#111318]"
                        >
                          <MapPin
                            className="h-4 w-4 shrink-0 text-[#6251E8]"
                            aria-hidden="true"
                          />
                          <span>{city}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[32px] bg-[#0A0B10] px-6 py-16 text-center text-white sm:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7DF8]">
              Become a Supplier
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Partner With Mahazna International
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              Interested in partnering with Mahazna International? Send your company profile and
              product catalog to{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-semibold text-white underline decoration-[#8B7DF8] decoration-2 underline-offset-4"
              >
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={`mailto:${COMPANY.email}?subject=Supplier%20Partnership%20Profile`}
                className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-center text-xs font-semibold text-[#0A0B10] transition-colors hover:bg-[#8B7DF8] hover:text-white sm:px-7 sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all sm:break-normal">Send Profile to {COMPANY.email}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
