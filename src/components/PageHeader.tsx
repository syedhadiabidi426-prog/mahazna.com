import { Reveal } from './Reveal';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  text: string;
}

export function PageHeader({
  eyebrow = 'Mahazna International',
  title,
  text,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0B0D]">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#E5383B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5383B]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.04]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {text}
          </p>
          <div className="mt-8 h-[2px] w-16 bg-[#E5383B]" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
