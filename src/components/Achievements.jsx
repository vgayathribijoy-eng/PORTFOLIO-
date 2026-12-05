import { Award, Calendar, Edit3 } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Certifications"
          title="Milestones &"
          highlight="certifications"
          description="Editable cards prepared for your verified awards, competition placements, and technical certifications."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievementsData.map((item) => (
            <article
              key={item.id}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1 text-[11px] font-medium text-slate-300">
                    <Edit3 className="h-3 w-3 text-violet-300" aria-hidden="true" />
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">
                  {item.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>{item.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
