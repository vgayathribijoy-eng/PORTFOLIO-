import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Download,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onDownloadResume }) {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/6 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="min-w-0 lg:col-span-7">
          {/* Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 sm:text-sm">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {personalInfo.statusLabel}
          </div>

          <h1 className="text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient block sm:inline">
              {personalInfo.name}
            </span>
          </h1>

          <p className="mt-4 text-lg font-medium text-cyan-200/90 sm:text-xl">
            {personalInfo.role}
            {personalInfo.professionalTitle && (
              <span className="text-slate-300"> · {personalInfo.professionalTitle}</span>
            )}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personalInfo.heroSummary}
          </p>

          {/* Academic & Leadership Pills */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <Code2 className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              {personalInfo.currentYear} · {personalInfo.degree}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {personalInfo.leadership}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-400/70 hover:bg-cyan-500/20"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-slate-800"
            >
              <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Developer Code Illustration */}
        <div className="min-w-0 lg:col-span-5">
          <div className="animate-float-slow relative">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/35 via-blue-500/30 to-cyan-400/35 blur-xl"
            />
            <div className="glass-card relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/75 px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-500/85" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/85" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
                </div>

                {/* File Switcher Tabs */}
                <div role="tablist" aria-label="Developer profile code preview" className="flex gap-1">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'profile'}
                    onClick={() => setActiveTab('profile')}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                      activeTab === 'profile'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    developer.ts
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'stack'}
                    onClick={() => setActiveTab('stack')}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                      activeTab === 'stack'
                        ? 'bg-violet-500/20 text-violet-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    focus.json
                  </button>
                </div>
              </div>

              {/* Code Content */}
              <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                {activeTab === 'profile' ? (
                  <pre className="overflow-x-auto text-slate-300">
                    <code>
                      <span className="text-violet-400">const</span>{' '}
                      <span className="text-cyan-300">engineer</span>{' '}
                      <span className="text-slate-500">=</span> {'{\n'}
                      {'  '}name:{' '}
                      <span className="text-emerald-300">
                        &quot;{personalInfo.name}&quot;
                      </span>
                      ,{'\n'}
                      {'  '}degree:{' '}
                      <span className="text-emerald-300">&quot;B.Tech CSE&quot;</span>,
                      {'\n'}
                      {'  '}year:{' '}
                      <span className="text-amber-300">&quot;{personalInfo.currentYear}&quot;</span>,{'\n'}
                      {'  '}leadership:{' '}
                      <span className="text-emerald-300">
                        &quot;{personalInfo.leadership}&quot;
                      </span>
                      ,{'\n'}
                      {'  '}title:{' '}
                      <span className="text-cyan-300">
                        &quot;{personalInfo.professionalTitle}&quot;
                      </span>
                      ,{'\n'}
                      {'  '}status:{' '}
                      <span className="text-sky-300">
                        &quot;{personalInfo.statusLabel}&quot;
                      </span>
                      {'\n}'}
                      ;
                    </code>
                  </pre>
                ) : (
                  <pre className="overflow-x-auto text-slate-300">
                    <code>
                      {'{\n'}
                      {'  '}
                      <span className="text-violet-300">&quot;interests&quot;</span>: [
                      {'\n'}
                      {personalInfo.interests.map((interest, index) => (
                        <span key={interest}>
                          {'    '}
                          <span className="text-cyan-300">&quot;{interest}&quot;</span>
                          {index < personalInfo.interests.length - 1 ? ',' : ''}
                          {'\n'}
                        </span>
                      ))}
                      {'  '}],{'\n'}
                      {'  '}
                      <span className="text-violet-300">&quot;tools&quot;</span>: [
                      <span className="text-emerald-300">&quot;Git&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;Docker&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;PostgreSQL&quot;</span>]
                      {'\n}'}
                    </code>
                  </pre>
                )}

                {/* Bottom terminal prompt bar */}
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    ready · build-with-purpose
                  </span>
                  <span className="inline-flex items-center gap-1 text-violet-300">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    CSE &apos;26+
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
