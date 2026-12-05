import { Briefcase, Calendar, CheckCircle2, Users } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Leadership"
          title="Leadership, technical"
          highlight="activities & growth"
          description="Student leadership and editable slots for workshops, hackathons, and internship experiences."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-cyan-500/10 md:before:block">
          {experienceData.map((item, idx) => (
            <article
              key={item.id}
              className="glass-card relative rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 sm:p-7 md:ml-14"
            >
              {/* Timeline marker on desktop */}
              <div
                aria-hidden="true"
                className="absolute top-7 -left-14 hidden h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#0b1224] text-cyan-300 shadow-lg shadow-cyan-500/10 md:flex"
              >
                {idx === 0 ? (
                  <Users className="h-5 w-5" />
                ) : (
                  <Briefcase className="h-5 w-5" />
                )}
              </div>

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <span className="inline-block rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-violet-300 uppercase">
                    {item.type}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-white">{item.role}</h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
                    {item.organization}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-white/10 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {item.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {item.highlights.map((highlight, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
