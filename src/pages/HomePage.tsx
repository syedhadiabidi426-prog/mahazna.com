import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Earth,
  Factory,
  FileCheck,
  Search,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import { ComplianceSection } from '../components/ComplianceSection';
import { QuickQuoteSection } from '../components/QuickQuoteSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import {
  COMPANY,
  CREDENTIALS_TICKER,
  HOME_CATEGORIES,
  KEY_METRICS,
  SITE_IMAGES,
  SUPPLIER_NETWORKS,
  TRADE_PILLARS,
} from '../data/mahaznaData';

const PILLAR_ICONS = {
  Ship,
  Factory,
  Search,
  FileCheck,
};

export function HomePage() {
  const tickerItems = [
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
  ];

  return (
    <>
      {/* 1. FULL-BLEED ARCHITECTURAL CINEMA HERO */}
      <section className="relative overflow-hidden bg-[#0A0B0D] text-white">
        <div className="absolute inset-0">
          <img
            src={SITE_IMAGES.hero}
            alt="Deep-water container ship gliding through calm twilight harbor waters"
            className="h-full w-full object-cover object-center opacity-85"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D] via-[#0A0B0D]/75 to-[#0A0B0D]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-[#0A0B0D]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-4 pt-20 pb-14 sm:px-6 md:pt-28 md:pb-20 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5383B]">
                FBR &amp; PSW Registered Import / Export House · Karachi, Pakistan
              </p>

              <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[72px]">
                Global Trade, Built on Trust &amp; Quality
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
                Exporting Pakistan’s finest textiles, non-woven bags, and commodities
                worldwide—while importing reliable machinery and essential goods from China.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E5383B] px-8 py-4 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-[#E5383B]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8282B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-8 py-4 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#0A0B0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/services"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-[#121418]/85 p-3 pr-5 text-white backdrop-blur-2xl shadow-2xl transition-all duration-200 hover:-translate-y-1 hover:border-white/30"
              >
                <SafeImage
                  src={SITE_IMAGES.corridor}
                  alt="Karachi to global ports freight corridor"
                  className="h-20 w-28 shrink-0 rounded-xl"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5383B]">
                    Trade Corridor
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">
                    Karachi ↔ Global &amp; China
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#D1D5DB] group-hover:text-white">
                    View services
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Integrated architectural ledger */}
          <dl className="mt-16 grid overflow-hidden rounded-2xl border border-white/15 bg-[#121418]/85 backdrop-blur-xl shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-b border-white/10 px-6 py-6 last:border-b-0 sm:border-r sm:even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"
              >
                <dd className="font-display text-xl font-bold tabular-nums text-white md:text-2xl">
                  {metric.value}
                </dd>
                <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#D1D5DB]">
            <p className="flex items-center gap-2">
              <Earth className="h-4 w-4 shrink-0 text-[#E5383B]" aria-hidden="true" />
              <span>{COMPANY.tagline}</span>
            </p>
            <p className="hidden items-center gap-2 sm:flex">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5383B]" aria-hidden="true" />
              <span>
                Verified mills in Karachi, Faisalabad &amp; Lahore · Direct factory partners in
                Guangzhou, Yiwu, Ningbo &amp; Shanghai
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS TICKER */}
      <section
        className="overflow-hidden border-y border-white/10 bg-[#121418] py-4"
        aria-label="Credentials"
      >
        <div className="marquee-track">
          {tickerItems.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-7 flex items-center text-xs font-semibold uppercase tracking-[0.2em] text-[#D1D5DB] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="ml-14 text-[#E5383B]" aria-hidden="true">
                ◆
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO OVERVIEW */}
      <section className="relative mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5383B]">
              Karachi, Pakistan · Import, Export &amp; General Trading
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Your Strategic Partner in International Trade
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Based in Karachi, Pakistan, Mahazna International bridges global buyers with verified
              manufacturers. Whether you are sourcing export-grade textiles and eco-friendly
              packaging from Pakistan or importing industrial machinery and raw materials from
              China, we manage sourcing, quality control, and logistics under one roof.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0A0B0D] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5383B] hover:text-white"
              >
                <span>About Mahazna International</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white"
              >
                Explore Our Services
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            <Reveal delay={0.05}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-8 text-[#0A0B0D] shadow-xl transition-transform duration-300 hover:-translate-y-1">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0B0D] text-[#E5383B]">
                  <Ship className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-bold text-[#0A0B0D]">
                    Pakistan Exports
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    Export-grade textiles, non-woven bags, and agro/industrial commodities shipped
                    worldwide.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-[#121418] p-8 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:mt-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#191C22] text-[#E5383B]">
                  <Factory className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-bold text-white">China Imports</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    Vetted machinery, spare parts, raw materials, and commercial goods imported
                    directly from China.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CORE TRADE PILLARS — 2x2 HORIZONTAL SPLIT PANELS */}
      <section className="border-y border-white/10 bg-[#121418] py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5383B]">
                  Core Trade Pillars
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                  End-to-end execution across four pillars
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-[#E5383B] decoration-2 underline-offset-4 whitespace-nowrap transition-colors hover:text-[#E5383B]"
              >
                <span>View all services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {TRADE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <article className="card-zoom grid overflow-hidden rounded-3xl border border-white/12 bg-[#191C22] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-white/25 sm:grid-cols-12">
                    <div className="relative h-56 sm:col-span-5 sm:h-full">
                      <SafeImage src={pillar.img} alt={pillar.title} className="h-full w-full" />
                    </div>

                    <div className="flex flex-col justify-between p-8 sm:col-span-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF] tabular-nums">
                            <span className="text-[#E5383B]">{pillar.num}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{pillar.focusArea}</span>
                          </span>
                          <Icon className="h-4 w-4 text-[#E5383B]" aria-hidden="true" />
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-bold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HIGH-CONTRAST GALLERY WHITE PRODUCT SHOWCASE */}
      <section className="bg-white py-24 text-[#0A0B0D] lg:py-32">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5383B]">
                  Product Portfolio
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0A0B0D] md:text-5xl">
                  Four core trade categories
                </h2>
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0B0D] underline decoration-[#E5383B] decoration-2 underline-offset-4 whitespace-nowrap transition-colors hover:text-[#E5383B]"
              >
                <span>Browse full catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.title} delay={idx * 0.06}>
                <article className="card-zoom flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8F9FA] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <SafeImage src={cat.img} alt={cat.title} className="aspect-[4/3] w-full" />
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5383B]">
                      {cat.corridor}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0A0B0D]">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {cat.desc}
                    </p>
                    <Link
                      to={`/products?category=${encodeURIComponent(cat.category)}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0B0D] transition-colors hover:text-[#E5383B]"
                    >
                      <span>View products</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GLOBAL REACH · DUAL-CORRIDOR ADVANTAGE WITH NEW LUXURY PORT AERIAL PHOTO */}
      <section className="bg-[#0A0B0D] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E5383B]">
                  <Earth className="h-4 w-4" aria-hidden="true" />
                  <span>Global Reach · Dual-Corridor Advantage</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                  Connecting Pakistan’s manufacturing to global markets &amp; China’s industry to
                  Pakistan
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#9CA3AF] md:text-base">
                  From our Karachi headquarters, we coordinate container exports to global buyers
                  while managing verified factory procurement from China’s top manufacturing hubs.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-14 overflow-hidden rounded-[28px] border border-white/15 shadow-2xl">
              <SafeImage
                src={SITE_IMAGES.corridor}
                alt="Illuminated international deep-sea container port terminal at blue-hour dusk"
                className="aspect-[16/8] min-h-[300px] w-full lg:min-h-[420px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-center justify-between gap-4 sm:inset-x-10 sm:bottom-9">
                <div className="max-w-xl">
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Karachi ↔ Global Ports &amp; Chinese Hubs
                  </p>
                  <p className="mt-1.5 text-sm text-[#E5E7EB]">
                    Single-point accountability from factory inspection to port clearance
                  </p>
                </div>
                <Link
                  to="/suppliers"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5383B] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8282B]"
                >
                  <span>Explore Supplier Network</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[SUPPLIER_NETWORKS.pakistan, SUPPLIER_NETWORKS.china].map((region, idx) => (
              <Reveal key={region.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-white/12 bg-[#121418] p-8 transition-colors hover:border-white/25">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5383B]">
                    {region.badge}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {region.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{region.text}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-[#D1D5DB]">
                    {region.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E5383B]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    {region.cities.map((city, cIdx) => (
                      <span key={city} className="inline-flex items-center gap-2">
                        {cIdx > 0 && (
                          <span aria-hidden="true" className="text-[#E5383B]">
                            ·
                          </span>
                        )}
                        <span>{city}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY WHITE COMPLIANCE & QUALITY */}
      <ComplianceSection />

      {/* 8. OBSIDIAN QUICK TRADE QUOTE */}
      <QuickQuoteSection />

      {/* 9. FINAL CONVERSION BANNER */}
      <section className="mx-auto max-w-[1320px] px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[28px] bg-white px-6 py-16 text-center text-[#0A0B0D] shadow-2xl sm:px-12 lg:py-24">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0A0B0D] md:text-5xl">
              Have a sourcing inquiry or export requirement?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#4B5563]">
              Share your product specifications, target volume, or machinery requirements and
              receive a prompt quotation from our Karachi trade desk.
            </p>
            <div className="mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5383B] px-8 py-4 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-[#E5383B]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8282B]"
              >
                <span>Contact Our Trade Desk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
