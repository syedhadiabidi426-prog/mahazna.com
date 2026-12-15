import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Earth,
  MapPin,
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

  const leadCategory = HOME_CATEGORIES[0];
  const wideCategory = HOME_CATEGORIES[1];
  const secondaryCategories = HOME_CATEGORIES.slice(2);

  return (
    <>
      {/* 1. HERO — FULL-BLEED ATMOSPHERIC DARK-TO-INDIGO SHOWCASE */}
      <section
        className="relative flex w-full items-center overflow-hidden text-white sm:min-h-[580px] lg:min-h-[640px]"
        style={{
          background:
            'linear-gradient(180deg, #0A0B10 0%, #0A0B10 46%, #4537B8 78%, #9D91FA 91%, #FFFFFF 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-luminosity">
          <img
            src={SITE_IMAGES.hero}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,11,16,0.82) 0%, rgba(10,11,16,0.45) 52%, rgba(255,255,255,0) 88%, #FFFFFF 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-14 md:pt-20 md:pb-16 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/75 sm:text-xs">
                FBR &amp; PSW Registered Trading House · Karachi, Pakistan
              </p>

              <h1 className="mt-4 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:mt-5 sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.04]">
                <span className="block">Global Trade.</span>
                <span className="block">Built on Trust</span>
                <span className="block text-[#9D8FFF]">&amp; Quality.</span>
                <span className="mt-1 block text-white">Pakistan ↔ China.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <p className="max-w-md text-base leading-relaxed text-white/85">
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

          <div className="mt-12 flex flex-col items-start justify-between gap-6 pt-4 sm:mt-16 sm:gap-8 sm:pt-6 md:mt-20 lg:flex-row lg:items-end">
            <div className="flex flex-wrap items-center gap-3.5 text-[#111318] sm:gap-4">
              <div className="flex -space-x-2.5">
                {heroPreviewThumbs.map((thumb) => (
                  <img
                    key={thumb.alt}
                    src={thumb.src}
                    alt={thumb.alt}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover shadow-xs sm:h-10 sm:w-10"
                  />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6251E8] sm:text-xs">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>PK ↔ CN Dual Trade Corridor</span>
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#111318] sm:text-sm">
                  100% Pre-Shipment Inspection · FOB / CIF / CNF
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-4 sm:w-auto sm:items-end sm:gap-5">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 border-b border-[#111318] pb-0.5 text-sm font-semibold text-[#111318] whitespace-nowrap transition-colors hover:border-[#6251E8] hover:text-[#6251E8]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-2.5 sm:gap-3">
                {heroPreviewThumbs.map((thumb) => (
                  <Link
                    key={thumb.alt}
                    to="/products"
                    className="card-zoom block h-14 w-14 overflow-hidden rounded-xl border border-[#E6E8EF] bg-white shadow-sm sm:h-20 sm:w-20 sm:rounded-2xl"
                  >
                    <SafeImage src={thumb.src} alt={thumb.alt} className="h-full w-full" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US — EDITORIAL SPLIT + ARCHITECTURAL PHOTO COLLAGE (SAME FULL SCALE) */}
      <section className="arch-grid relative flex w-full items-center overflow-hidden border-t border-[#E6E8EF] bg-white py-16 sm:py-20 lg:min-h-[640px] lg:py-24">
        <div
          className="pointer-events-none absolute top-0 right-0 h-[360px] w-[520px] opacity-40"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(98, 81, 232, 0.12), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Narrative */}
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
                <span className="font-mono tabular-nums">01</span>
                <span className="h-[1px] w-8 bg-[#6251E8]" aria-hidden="true" />
                <span>About Us</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111318] sm:text-5xl">
                Your Strategic Partner in{' '}
                <span className="text-[#6251E8]">International Trade.</span>
              </h2>

              <p className="mt-6 text-base font-medium leading-relaxed text-[#111318] sm:text-lg">
                Based in Karachi, Pakistan, Mahazna International bridges global buyers with
                verified manufacturers across textiles, packaging, commodities, and industrial
                machinery.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#646873] sm:text-base">
                Whether you are sourcing export-grade textiles and eco-friendly packaging from
                Pakistan or importing industrial machinery and raw materials from China, we manage
                sourcing, quality control, and logistics under one roof.
              </p>

              <div className="mt-9 grid gap-7 border-t border-[#E6E8EF] pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                    Global Supply
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111318]">
                    Pakistan Exports
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#646873]">
                    Export-grade textiles, non-woven bags, and agro/industrial commodities shipped
                    worldwide.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                    Local Distribution
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111318]">
                    China Imports
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#646873]">
                    Vetted machinery, spare parts, raw materials, and commercial goods imported
                    directly from China.
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
                >
                  <span>About Mahazna International</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-xs font-medium text-[#646873]">{COMPANY.tagline}</span>
              </div>
            </Reveal>

            {/* Right Architectural 3-Photo Bento Showcase */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative space-y-4">
                <div
                  className="dot-matrix pointer-events-none absolute -top-5 -right-5 hidden h-36 w-36 opacity-75 sm:block"
                  aria-hidden="true"
                />

                {/* Top Full-Width Feature Visual */}
                <div className="card-zoom relative overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#0A0B10] shadow-lg">
                  <SafeImage
                    src="/images/corridor-trade.jpg"
                    alt="International container shipping corridor managed by Mahazna International"
                    className="aspect-[16/10] w-full"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0B10]/95 via-[#0A0B10]/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2 text-white sm:inset-x-6 sm:bottom-6 sm:gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9D8FFF] sm:text-xs">
                        Karachi Headquarters
                      </p>
                      <p className="mt-1 font-display text-base font-bold sm:text-xl">
                        FBR &amp; PSW Registered Trading House
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9D8FFF]" aria-hidden="true" />
                      <span>F.B. Area, Karachi</span>
                    </span>
                  </div>
                </div>

                {/* Bottom Two Clean Aligned Cards (Zero Overlap) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="card-zoom flex flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white shadow-xs transition-shadow duration-200 hover:shadow-md">
                    <SafeImage
                      src="/images/textiles-fabrics.jpg"
                      alt="Certified Pakistani textile fabrics"
                      className="aspect-[16/10] w-full"
                    />
                    <div className="border-t border-[#E6E8EF] p-4 sm:p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                        Global Supply
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#111318]">
                        Pakistan Exports
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#646873]">
                        Certified textiles, non-woven bags &amp; commodities.
                      </p>
                    </div>
                  </div>

                  <div className="card-zoom flex flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white shadow-xs transition-shadow duration-200 hover:shadow-md">
                    <SafeImage
                      src="/images/packaging-machinery.jpg"
                      alt="China industrial machinery and procurement"
                      className="aspect-[16/10] w-full"
                    />
                    <div className="border-t border-[#E6E8EF] p-4 sm:p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                        Two-Way Trade Model
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#111318]">
                        China Procurement
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#646873]">
                        Export management &amp; direct factory sourcing under one roof.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CORE TRADE PILLARS — ASYMMETRIC ARCHITECTURAL BENTO (FULL-BLEED SCALE) */}
      <section
        className="relative flex w-full items-center overflow-hidden border-t border-[#E6E8EF] py-16 sm:py-20 lg:min-h-[640px] lg:py-24"
        style={{
          background: 'linear-gradient(135deg, #F5F4FE 0%, #F7F8FC 55%, #EEF0FA 100%)',
        }}
      >
        <div className="dot-matrix pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
                  <span className="font-mono tabular-nums">02</span>
                  <span className="h-[1px] w-8 bg-[#6251E8]" aria-hidden="true" />
                  <span>Core Trade Pillars</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#111318] sm:text-5xl">
                  End-to-End Execution{' '}
                  <span className="text-[#6251E8]">Across Four Pillars.</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-5 lg:justify-end">
                <p className="max-w-md text-sm leading-relaxed text-[#646873] sm:text-base lg:text-right">
                  Every shipment is backed by factory vetting, pre-shipment quality control, and
                  PSW-compliant trade documentation.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
                >
                  <span>View All Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Asymmetric 2-Row Bento Grid */}
          <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-12">
            {/* Top 2 Large Featured Visual Panels */}
            {TRADE_PILLARS.slice(0, 2).map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06} className="lg:col-span-6">
                <article className="card-zoom group relative overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#0A0B10] shadow-md">
                  <SafeImage
                    src={pillar.img}
                    alt={pillar.title}
                    className="aspect-[4/3] min-h-[250px] w-full sm:aspect-[16/10]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0B10]/95 via-[#0A0B10]/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9D8FFF]">
                      <span className="font-mono tabular-nums">{pillar.num}</span>
                      <span className="h-[1px] w-6 bg-[#9D8FFF]/60" aria-hidden="true" />
                      <span>{pillar.focusArea}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-white/85 sm:mt-2 sm:text-sm">
                      {pillar.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Bottom 2 Horizontal Architectural Split Cards */}
            {TRADE_PILLARS.slice(2).map((pillar, idx) => (
              <Reveal key={pillar.title} delay={(idx + 2) * 0.06} className="lg:col-span-6">
                <article className="card-zoom grid h-full overflow-hidden rounded-3xl border border-[#E6E8EF] bg-white shadow-xs transition-shadow duration-200 hover:shadow-md sm:grid-cols-12">
                  <div className="relative sm:col-span-5">
                    <SafeImage
                      src={pillar.img}
                      alt={pillar.title}
                      className="h-48 w-full sm:h-full sm:min-h-[220px]"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                        <span className="font-mono tabular-nums">{pillar.num}</span>
                        <span className="h-[1px] w-5 bg-[#6251E8]/50" aria-hidden="true" />
                        <span>{pillar.focusArea}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-[#111318]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#646873]">{pillar.text}</p>
                    </div>
                    <Link
                      to="/services"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111318] transition-colors hover:text-[#6251E8]"
                    >
                      <span>Explore workflow</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS MARQUEE RIBBON */}
      <section
        className="w-full overflow-hidden border-y border-[#E6E8EF] bg-white py-4 text-[#646873]"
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

      {/* 4. PRODUCT PORTFOLIO — STAGGERED LIGHT GALLERY MOSAIC (FULL-BLEED SCALE) */}
      <section className="relative flex w-full items-center overflow-hidden bg-white py-16 sm:py-20 lg:min-h-[640px] lg:py-24">
        <div
          className="dot-matrix pointer-events-none absolute top-0 left-0 h-56 w-64 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
                  <span className="font-mono tabular-nums">03</span>
                  <span className="h-[1px] w-8 bg-[#6251E8]" aria-hidden="true" />
                  <span>Product Portfolio</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#111318] md:text-5xl">
                  Four Core <span className="text-[#6251E8]">Trade Categories.</span>
                </h2>
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8]"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid items-stretch gap-6 sm:mt-12 lg:grid-cols-12">
            {/* Lead Light Showcase Card */}
            <Reveal className="lg:col-span-6">
              <article className="card-zoom flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#F5F6FA] transition-shadow duration-200 hover:shadow-md">
                <div className="relative min-h-[220px] flex-1 overflow-hidden sm:min-h-[280px]">
                  <SafeImage
                    src={leadCategory.img}
                    alt={leadCategory.title}
                    className="h-full w-full"
                  />
                </div>
                <div className="border-t border-[#E6E8EF] bg-white p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                    {leadCategory.corridor}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#111318] sm:text-3xl">
                    {leadCategory.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#646873]">
                    {leadCategory.desc}
                  </p>
                  <Link
                    to={`/products?category=${encodeURIComponent(leadCategory.category)}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6251E8]"
                  >
                    <span>View products</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Right Asymmetric Stack */}
            <div className="grid gap-6 lg:col-span-6">
              {/* Wide Horizontal Feature Card */}
              <Reveal delay={0.05}>
                <article className="card-zoom grid overflow-hidden rounded-3xl border border-[#E6E8EF] bg-[#F5F6FA] transition-shadow duration-200 hover:shadow-md sm:grid-cols-12">
                  <div className="relative sm:col-span-5">
                    <SafeImage
                      src={wideCategory.img}
                      alt={wideCategory.title}
                      className="h-52 w-full sm:h-full sm:min-h-[210px]"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6251E8]">
                        {wideCategory.corridor}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#111318]">
                        {wideCategory.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#646873]">
                        {wideCategory.desc}
                      </p>
                    </div>
                    <Link
                      to={`/products?category=${encodeURIComponent(wideCategory.category)}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#6251E8]"
                    >
                      <span>View products</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>

              {/* Bottom 2-Column Split */}
              <div className="grid gap-6 sm:grid-cols-2">
                {secondaryCategories.map((cat, idx) => (
                  <Reveal key={cat.title} delay={(idx + 2) * 0.05}>
                    <article className="card-zoom flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6E8EF] bg-white transition-shadow duration-200 hover:shadow-md">
                      <SafeImage src={cat.img} alt={cat.title} className="aspect-[16/10] w-full" />
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6251E8]">
                            {cat.corridor}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-bold text-[#111318]">
                            {cat.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#646873]">
                            {cat.desc}
                          </p>
                        </div>
                        <Link
                          to={`/products?category=${encodeURIComponent(cat.category)}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111318] transition-colors hover:text-[#6251E8]"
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
          </div>
        </div>
      </section>

      {/* 5. GLOBAL REACH · DUAL-CORRIDOR SHOWCASE (LIGHT ARCHITECTURAL ATLAS, FULL-BLEED SCALE) */}
      <section className="arch-grid relative flex w-full items-center overflow-hidden border-t border-[#E6E8EF] bg-[#F5F6FA] py-16 text-[#111318] sm:py-20 lg:min-h-[640px] lg:py-24">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[760px] -translate-x-1/2 opacity-50"
          style={{
            background:
              'radial-gradient(ellipse at center top, rgba(98, 81, 232, 0.12), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
                  <Earth className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Global Reach · Dual-Corridor Advantage</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-[#111318] md:text-4xl lg:text-5xl">
                  Connecting Pakistan’s manufacturing to global markets &amp; China’s industry to
                  Pakistan
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#646873] md:text-base">
                  From our Karachi headquarters, we coordinate container exports to global buyers
                  while managing verified factory procurement from China’s top manufacturing hubs.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#E6E8EF] bg-white shadow-sm sm:mt-12">
              <div className="relative">
                <SafeImage
                  src={SITE_IMAGES.corridor}
                  alt="Illuminated international deep-sea container port terminal at blue-hour dusk"
                  className="aspect-[16/9] w-full sm:aspect-[16/7] sm:min-h-[280px]"
                />
                <div
                  className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#0A0B10]/70 via-[#0A0B10]/15 to-transparent sm:block"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E8EF] bg-white p-5 text-[#111318] sm:absolute sm:inset-x-6 sm:bottom-6 sm:rounded-2xl sm:border sm:border-white/25 sm:bg-white/95 sm:px-6 sm:py-4 sm:shadow-lg sm:backdrop-blur-md">
                <div>
                  <p className="font-display text-base font-bold text-[#111318] sm:text-xl">
                    Karachi ↔ Global Ports &amp; Chinese Hubs
                  </p>
                  <p className="mt-0.5 text-xs text-[#646873] sm:text-sm">
                    Single-point accountability from factory inspection to port clearance
                  </p>
                </div>
                <Link
                  to="/suppliers"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6251E8] sm:w-auto sm:text-sm"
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
                <div className="card-zoom grid h-full overflow-hidden rounded-3xl border border-[#E6E8EF] bg-white shadow-xs sm:grid-cols-12 lg:grid-cols-1 xl:grid-cols-12">
                  <div className="relative sm:col-span-4 lg:col-span-1 xl:col-span-4">
                    <SafeImage
                      src={region.img}
                      alt={region.title}
                      className="h-52 w-full sm:h-full lg:h-56 xl:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-8 sm:p-7 lg:col-span-1 xl:col-span-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6251E8]">
                        {region.badge}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#111318] sm:text-2xl">
                        {region.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#646873]">{region.text}</p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#E6E8EF] pt-4 text-sm text-[#111318]">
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
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E6E8EF] pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#646873]">
                      {region.cities.map((city, cIdx) => (
                        <span key={city} className="inline-flex items-center gap-2">
                          {cIdx > 0 && (
                            <span aria-hidden="true" className="text-[#6251E8]">
                              ·
                            </span>
                          )}
                          <span>{city}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPLIANCE & QUALITY + PK ↔ CN LIGHT METRICS */}
      <ComplianceSection />

      {/* 7. QUICK TRADE QUOTE */}
      <QuickQuoteSection />

      {/* 8. FINAL CTA — FULL-BLEED ATMOSPHERIC TRADE BAND */}
      <section
        className="relative flex w-full items-center overflow-hidden py-16 text-white sm:py-20 lg:min-h-[460px] lg:py-24"
        style={{
          background: 'linear-gradient(135deg, #0A0B10 0%, #17143A 55%, #3B2FA3 100%)',
        }}
      >
        <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 opacity-15 mix-blend-luminosity">
          <img
            src={SITE_IMAGES.corridor}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D8FFF]">
                  Karachi Trade Desk · FBR &amp; PSW Registered
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
                  Have a sourcing inquiry or{' '}
                  <span className="text-[#9D8FFF]">export requirement?</span>
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                  Share your product specifications, target volume, or machinery requirements and
                  receive a prompt quotation from our Karachi trade desk.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#111318] whitespace-nowrap shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#9D8FFF] hover:text-white"
                >
                  <span>Contact Our Trade Desk</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
