import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Code2,
  Globe,
  Database,
  Wrench,
  Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, languages, and"
          highlight="CS foundations"
          description="Verified skills across programming languages, web technologies, databases, developer tooling, and core computer science subjects."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <article
                key={category.id}
                className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${category.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-1.5 text-sm font-medium text-slate-200 transition group-hover:border-cyan-400/25 hover:border-cyan-400/50 hover:text-cyan-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
