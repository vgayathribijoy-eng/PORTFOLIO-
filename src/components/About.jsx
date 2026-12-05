import { Compass, Layers, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building practical software with"
          highlight="curiosity & discipline"
          description="Grounded in computer science fundamentals and driven by hands-on engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Bio */}
          <div className="glass-card min-w-0 rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Compass className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                Core Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-200"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Snapshot Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {personalInfo.highlights.map((item) => (
              <div
                key={item.label}
                className="glass-card flex items-center justify-between rounded-2xl p-5 transition duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {item.value}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
