import { Briefcase } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TEAM_MEMBERS } from '../data/mahaznaData';

export function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Our Team"
        text="Mahazna International is driven by a dedicated leadership team combining decades of textile and manufacturing experience with modern global trade operations."
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} delay={(idx % 3) * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white transition-shadow duration-200 hover:shadow-lg">
                <div className="relative flex aspect-[4/3] flex-col items-center justify-center border-b border-[#E6E8EF] bg-[#0A0B10] px-6 text-center">
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-[#8B7DF8]/45 bg-white/[0.06] font-display text-2xl font-bold tracking-wider text-white"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7DF8]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{member.department}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-display text-2xl font-bold text-[#111318]">{member.name}</h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#6251E8]">{member.role}</p>

                  <div className="mt-5 border-t border-[#E6E8EF] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646873]">
                      Core Responsibilities
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#646873]">
                      {member.responsibilities}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
