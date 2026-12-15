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

      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} delay={(idx % 3) * 0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121418] transition-colors hover:border-white/20">
                <div className="relative flex aspect-[4/3] flex-col items-center justify-center border-b border-white/10 bg-[#191C22] px-6 text-center">
                  <div
                    className="flex h-22 w-22 items-center justify-center rounded-full border border-[#E5383B]/45 bg-[#0A0B0D] font-display text-2xl font-bold tracking-wider text-white"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                    <Briefcase className="h-3.5 w-3.5 text-[#E5383B]" aria-hidden="true" />
                    <span>{member.department}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-display text-2xl font-bold text-white">{member.name}</h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#E5383B]">{member.role}</p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                      Core Responsibilities
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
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
