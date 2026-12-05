import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background &"
          highlight="relevant coursework"
          description="Undergraduate foundation in Computer Science and Engineering with core systems and software coursework."
        />

        <div className="space-y-6">
          {educationData.map((edu) => (
            <article
              key={edu.id}
              className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                        {edu.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        {edu.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-200">
                    {edu.currentStatus}
                  </span>
                  <span className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1 text-xs font-medium text-slate-300">
                    {edu.gradePlaceholder}
                  </span>
                </div>
              </div>

              <div className="relative mt-6">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <BookOpen className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Relevant Coursework
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {edu.coursework.map((course) => (
                    <div
                      key={course}
                      className="rounded-xl border border-white/10 bg-slate-950/65 px-4 py-2.5 text-sm font-medium text-slate-200"
                    >
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
