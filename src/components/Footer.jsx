import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050711] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {personalInfo.degree} · {personalInfo.leadership}
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <a href="#about" className="transition hover:text-cyan-300">
            About
          </a>
          <a href="#skills" className="transition hover:text-cyan-300">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-cyan-300">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-cyan-300">
            Contact
          </a>
        </div>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
