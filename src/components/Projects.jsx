import { useState } from 'react';
import { ExternalLink, FolderGit2, Github, Info } from 'lucide-react';
import { projects } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const filters = ['All', 'Completed', 'In Progress'];

export default function Projects({ onNotify }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.status === activeFilter);

  const handleLinkClick = (event, url, label, projectTitle) => {
    if (!url) {
      event.preventDefault();
      onNotify?.({
        type: 'info',
        title: `${label} — Placeholder`,
        message: `Add the verified URL for "${projectTitle}" in src/data/portfolioData.js when ready.`,
      });
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected engineering"
            highlight="projects"
            description="Hands-on projects across AI-assisted cybersecurity, autonomous monitoring, web applications, and Docker containerization."
          />

          {/* Status Filter Buttons */}
          <div
            role="group"
            aria-label="Filter projects by status"
            className="mb-12 inline-flex self-start rounded-xl border border-white/10 bg-slate-900/75 p-1"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isCompleted = project.status === 'Completed';
            const isGithubPlaceholder = !project.githubUrl;
            const isDemoPlaceholder = !project.liveDemoUrl;

            return (
              <article
                key={project.id}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                {/* Project Preview Visual */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-slate-950">
                  <img
                    src={project.image}
                    alt={`${project.title} preview illustration`}
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                        isCompleted
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                          : 'border-amber-400/35 bg-amber-500/15 text-amber-200'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCompleted ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="flex items-start gap-2 text-lg font-bold text-white">
                    <FolderGit2
                      className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{project.title}</span>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] text-cyan-200/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <a
                      href={project.githubUrl || '#projects'}
                      target={isGithubPlaceholder ? undefined : '_blank'}
                      rel={isGithubPlaceholder ? undefined : 'noopener noreferrer'}
                      onClick={(e) =>
                        handleLinkClick(
                          e,
                          project.githubUrl,
                          'GitHub Repository',
                          project.title
                        )
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isGithubPlaceholder ? 'GitHub (Placeholder)' : 'GitHub'}
                      </span>
                    </a>

                    {project.showLiveDemo && (
                      <a
                        href={project.liveDemoUrl || '#projects'}
                        target={
                          isDemoPlaceholder || project.liveDemoUrl.startsWith('#')
                            ? undefined
                            : '_blank'
                        }
                        rel={
                          isDemoPlaceholder || project.liveDemoUrl.startsWith('#')
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        onClick={(e) =>
                          handleLinkClick(
                            e,
                            project.liveDemoUrl,
                            'Live Demo',
                            project.title
                          )
                        }
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isDemoPlaceholder
                            ? 'Live Demo (Placeholder)'
                            : project.liveDemoPlaceholderLabel || 'Live Demo'}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <Info className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
          Repository and live demo links marked as placeholders can be updated anytime in{' '}
          <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-cyan-300">
            src/data/portfolioData.js
          </code>
          .
        </p>
      </div>
    </section>
  );
}
