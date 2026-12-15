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
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          'linear-gradient(180deg, #0A0B10 0%, #0A0B10 42%, #3B2FA3 78%, #8F82F8 93%, #FFFFFF 100%)',
      }}
    >
      <div className="relative mx-auto max-w-[1280px] px-4 pt-16 pb-24 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[62px] lg:leading-[1.06]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
