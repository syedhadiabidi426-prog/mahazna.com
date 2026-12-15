import { ClipboardCheck, Eye, Layers, Network, ShieldCheck, Target } from 'lucide-react';
import { ComplianceSection } from '../components/ComplianceSection';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SITE_IMAGES, WHY_CHOOSE_US } from '../data/mahaznaData';

const ADVANTAGE_ICONS = {
  Network,
  ClipboardCheck,
  ShieldCheck,
  Layers,
};

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="About Mahazna International"
        text="Connecting Pakistan’s Manufacturing to Global Markets & Sourcing Quality from China."
      />

      {/* Company Overview */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
              Company Overview
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] md:text-5xl">
              Dual-corridor trade expertise headquartered in Karachi
            </h2>
            <p className="text-base leading-relaxed text-[#646873] sm:text-lg">
              Mahazna International is a dynamic import, export, and general trading enterprise
              headquartered in Karachi, Pakistan. Built on a foundation of integrity, market
              expertise, and multi-generational commitment, we serve B2B buyers, wholesalers, and
              industrial clients across the globe.
            </p>
            <p className="text-base leading-relaxed text-[#646873] sm:text-lg">
              Our dual-corridor model gives our clients a distinct advantage: we export high-demand
              Pakistani products—including textiles, eco-friendly non-woven bags, and essential
              commodities—to international markets, while maintaining a strong procurement network
              in China to import machinery and commercial goods into Pakistan.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="grid grid-cols-2 gap-4 lg:col-span-6">
            <SafeImage
              src={SITE_IMAGES.about}
              alt="Pakistani textile rolls and export fabrics"
              label="Textile Manufacturing"
              className="aspect-[3/4] rounded-2xl border border-[#E6E8EF]"
            />
            <SafeImage
              src={SITE_IMAGES.corridor}
              alt="International container port shipping operations"
              label="Global Maritime Logistics"
              className="mt-10 aspect-[3/4] rounded-2xl border border-[#E6E8EF]"
            />
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F5F6FA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
              Strategic Foundation
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] md:text-5xl">
              Mission &amp; Vision
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Our Mission',
                icon: Target,
                text: 'To deliver reliable, cost-effective, and transparent import/export solutions that empower our global buyers and local industrial partners to grow with confidence.',
              },
              {
                title: 'Our Vision',
                icon: Eye,
                text: 'To become a recognized name in international trade by combining Pakistan’s manufacturing strength with China’s industrial innovation.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#E6E8EF] bg-white p-8">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F6FA] text-[#6251E8]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold text-[#111318]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#646873]">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6251E8]">
            Our Advantage
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] md:text-5xl">
            Why Choose Us
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E6E8EF] bg-[#F5F6FA] p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#6251E8] shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#646873]">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ComplianceSection />
    </>
  );
}
