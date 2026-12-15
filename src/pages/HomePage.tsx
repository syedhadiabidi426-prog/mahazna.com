import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Earth,
  LayoutGrid,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { ComplianceSection } from '../components/ComplianceSection';
import { QuickQuoteSection } from '../components/QuickQuoteSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import {
  COMPANY,
  CREDENTIALS_TICKER,
  HOME_CATEGORIES,
  SITE_IMAGES,
  SUPPLIER_NETWORKS,
  TRADE_PILLARS,
} from '../data/mahaznaData';

export function HomePage() {
  const tickerItems = [
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
    ...CREDENTIALS_TICKER,
  ];

  const heroPreviewThumbs = [
    { src: '/images/textiles-fabrics.jpg', alt: 'Pakistani export textiles' },
    { src: '/images/packaging-machinery.jpg', alt: 'China industrial machinery' },
    { src: SITE_IMAGES.corridor, alt: 'Global maritime corridor' },
  ];

  return (
    <>
      {/* 1. ATMOSPHERIC DARK-TO-INDIGO-TO-WHITE HERO MATCHING TEMPLATE */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            'linear-gradient(180deg, #0A0B10 0%, #0A0B10 46%, #4537B8 78%, #9D91FA 91%, #FFFFFF 100%)',
        }}
      >
        {/* Subtle real maritime vessel depth layered quietly behind dark gradient */}
        <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-luminosity">
          <img
            src={SITE_IMAGES.hero}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,11,16,0.82) 0%, rgba(10,11,16,0.45) 52%, rgba(255,255,255,0) 88%, #FFFFFF 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 pt-14 pb-12 sm:px-6 md:pt-20 md:pb-14 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left stacked bold headline */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-white/75">
                FBR &amp; PSW Registered Trading House · Karachi, Pakistan
              </p>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[64px]">
                <span className="block">Global Trade.</span>
                <span className="block">Built on Trust</span>
                <span className="block text-[#9D8FFF]">&amp; Quality.</span>
                <span className="mt-1 block text-white">Pakistan ↔ China.</span>
              </h1>
            </div>

            {/* Right supporting summary + dual CTAs */}
            <div className="lg:col-span-5 lg:pt-8">
              <p className="max-w-md text-base leading-relaxed text-white/80">
                Exporting Pakistan’s finest textiles, non-woven bags, and commodities
                worldwide—while importing reliable machinery and essential goods from China.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#111318] whitespace-nowrap shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F5F6FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Products</span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-85"
                >
                  <span>Contact Us</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111318]">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom White Transition Bar: Real Mahazna Credibility + 3 Square Previews */}
          <div className="mt-16 flex flex-col items-start justify-between gap-8 pt-6 md:mt-24 lg:flex-row lg:items-end">
            <div className="flex flex-wrap items-center gap-4 text-[#111318]">
              <div className="flex -space-x-2.5">
                {heroPreviewThumbs.map((thumb) => (
                  <img
                    key={thumb.alt}
                    src={thumb.src}
                    alt={thumb.alt}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6251E8]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PK ↔ CN Dual Trade Corridor</span>
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#111318]">
                  100% Pre-Shipment Inspection · FOB / CIF / CNF
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-5">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 border-b border-[#111318] pb-0.5 text-sm font-semibold text-[#111318] whitespace-nowrap transition-colors hover:border-[#6251E8] hover:text-[#6251E8]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-3">
                {heroPreviewThumbs.map((thumb) => (
                  <Link
                    key={thumb.alt}
                    to="/products"
                    className="card-zoom block h-16 w-16 overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white shadow-sm sm:h-20 sm:w-20"
                  >
                    <SafeImage src={thumb.src} alt={thumb.alt} className="h-full w-full" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ABOUT US / OVERVIEW SECTION MATCHING TEMPLATE */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#E6E8EF] bg-[#F5F6FA] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318]">
            <LayoutGrid className="h-3.5 w-3.5 text-[#6251E8]" aria-hidden="true" />
            <span>About Us</span>
          </span>
        </Reveal>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
          {/* Left column: Headline + Dot matrix + Circular lockup */}
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#111318] sm:text-5xl">
              Your Strategic Partner in{' '}
              <span className="text-[#6251E8]">International Trade.</span>
            </h2>

            <div className="dot-matrix mt-10 h-20 w-48" aria-hidden="true" />

            <div className="mt-10 flex items-center gap-4">
              <img
                src="/images/textiles-fabrics.jpg"
                alt="Pakistani export textiles"
                className="h-14 w-14 shrink-0 rounded-full border border-[#E6E8EF] object-cover"
              />
              <p className="max-w-xs text-sm leading-relaxed text-[#646873]">
                {COMPANY.tagline}
              </p>
            </div>
          </Reveal>

          {/* Right column: Lead statement + Why Mahazna */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:pl-8">
            <p className="font-display text-lg font-semibold leading-relaxed text-[#111318] sm:text-xl">
              Based in Karachi, Pakistan, Mahazna International bridges global buyers with verified
              manufacturers across textiles, packaging, commodities, and industrial machinery.
            </p>

            <div className="mt-12 border-t border-[#E6E8EF] pt-10">
              <h3 className="font-display text-2xl font-bold text-[#111318]">
                Why Mahazna International?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#646873]">
                Whether you are sourcing export-grade textiles and eco-friendly packaging from
                Pakistan or importing industrial machinery and raw materials from China, we manage
                sourcing, quality control, and logistics under one roof.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E6E8EF] bg-[#F5F6FA] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6251E8]">
                    Global Supply
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#111318]">
                    Pakistan Exports
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#646873]">
                    Export-grade textiles, non-woven bags, and agro/industrial commodities shipped
                    worldwide.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6E8EF] bg-[#F5F6FA] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6251E8]">
                    Local Distribution
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#111318]">
                    China Imports
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#646873]">
                    Vetted machinery, spare parts, raw materials, and commercial goods imported
                    directly from China.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
                >
                  <span>About Mahazna International</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. MIST CONTAINER: CORE TRADE PILLARS (01 — Title STYLE FROM TEMPLATE) */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-[#F5F6FA] px-6 py-16 sm:px-12 lg:py-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#E6E8EF] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318]">
              <LayoutGrid className="h-3.5 w-3.5 text-[#6251E8]" aria-hidden="true" />
              <span>Core Trade Pillars</span>
            </span>

            <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#111318] sm:text-5xl">
                  End-to-End Execution{' '}
                  <span className="text-[#6251E8]">Across Four Pillars.</span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#646873] sm:text-base">
                  Every shipment is backed by factory vetting, pre-shipment quality control, and
                  PSW-compliant trade documentation.
                </p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
                >
                  <span>View All Services</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRADE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <article className="card-zoom group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white">
                    <SafeImage src={pillar.img} alt={pillar.title} className="h-full w-full" />
                  </div>
                  <div className="mt-4 flex items-center gap-2.5 text-sm font-semibold text-[#111318]">
                    <span className="font-mono text-xs tabular-nums text-[#646873]">
                      {pillar.num}
                    </span>
                    <span className="h-[1px] w-6 bg-[#111318]/25" aria-hidden="true" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#646873]">{pillar.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CREDENTIALS MARQUEE STRIP */}
      <section
        className="mt-16 overflow-hidden border-y border-[#E6E8EF] bg-white py-4"
        aria-label="Credentials"
      >
        <div className="marquee-track">
          {tickerItems.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-7 flex items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#646873] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="ml-14 text-[#6251E8]" aria-hidden="true">
                ◆
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* 5. PRODUCT PORTFOLIO — FOUR CORE TRADE CATEGORIES */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#646873]">
                Product Portfolio
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#111318] md:text-5xl">
                Four Core <span className="text-[#6251E8]">Trade Categories.</span>
              </h2>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 0.05}>
              <article className="card-zoom flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white transition-shadow duration-200 hover:shadow-lg">
                <SafeImage src={cat.img} alt={cat.title} className="aspect-[4/3] w-full" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6251E8]">
                    {cat.corridor}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#111318]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#646873]">{cat.desc}</p>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.category)}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#6251E8]"
                  >
                    <span>View products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. GLOBAL REACH · DUAL-CORRIDOR SHOWCASE */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-[#0A0B10] px-6 py-16 text-white sm:px-12 lg:py-24">
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7DF8]">
                  <Earth className="h-4 w-4" aria-hidden="true" />
                  <span>Global Reach · Dual-Corridor Advantage</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-white md:text-5xl">
                  Connecting Pakistan’s manufacturing to global markets &amp; China’s industry to
                  Pakistan
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-white/70 md:text-base">
                  From our Karachi headquarters, we coordinate container exports to global buyers
                  while managing verified factory procurement from China’s top manufacturing hubs.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/12">
              <SafeImage
                src={SITE_IMAGES.corridor}
                alt="Illuminated international deep-sea container port terminal at blue-hour dusk"
                className="aspect-[16/8] min-h-[280px] w-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A0B10] via-[#0A0B10]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-center justify-between gap-4 sm:inset-x-10 sm:bottom-8">
                <div>
                  <p className="font-display text-xl font-bold text-white sm:text-2xl">
                    Karachi ↔ Global Ports &amp; Chinese Hubs
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    Single-point accountability from factory inspection to port clearance
                  </p>
                </div>
                <Link
                  to="/suppliers"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0B10] whitespace-nowrap transition-colors hover:bg-[#8B7DF8] hover:text-white"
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
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7DF8]">
                    {region.badge}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {region.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{region.text}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-white/85">
                    {region.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7DF8]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                    {region.cities.map((city, cIdx) => (
                      <span key={city} className="inline-flex items-center gap-2">
                        {cIdx > 0 && (
                          <span aria-hidden="true" className="text-[#8B7DF8]">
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

      {/* 7. COMPLIANCE & QUALITY */}
      <ComplianceSection />

      {/* 8. QUICK TRADE QUOTE */}
      <QuickQuoteSection />

      {/* 9. FINAL CTA */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[32px] border border-[#E6E8EF] bg-white px-6 py-16 text-center sm:px-12 lg:py-20">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-[#111318] md:text-5xl">
              Have a sourcing inquiry or{' '}
              <span className="text-[#6251E8]">export requirement?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#646873]">
              Share your product specifications, target volume, or machinery requirements and
              receive a prompt quotation from our Karachi trade desk.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-8 py-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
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
