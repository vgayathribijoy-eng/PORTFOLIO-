import { Download, FileText } from 'lucide-react';

export default function ResumeBanner({ onDownloadResume }) {
  return (
    <section id="resume" className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-3xl border border-cyan-400/20 p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-gradient-to-br from-violet-600/25 to-cyan-500/20 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-200">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Curriculum Vitae / Resume
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Looking for an engineering intern?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Download my resume for a structured overview of my B.Tech CSE
                coursework, technical skills, IEEE OES leadership, and engineering
                projects.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Setup note: place your PDF at{' '}
                <code className="rounded bg-slate-950/80 px-1.5 py-0.5 font-mono text-cyan-300">
                  public/resume.pdf
                </code>{' '}
                for instant one-click download.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
              >
                <Download className="h-4.5 w-4.5" aria-hidden="true" />
                Download Resume (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
