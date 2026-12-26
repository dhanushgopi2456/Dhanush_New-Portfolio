import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-slate-400">
        <div>
          <p className="font-medium text-slate-200">{RESUME_DATA.personal.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            &copy; {new Date().getFullYear()} · Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={RESUME_DATA.personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={RESUME_DATA.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${RESUME_DATA.personal.email}`}
            className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2 rounded-lg border border-white/[0.08] hover:border-white/[0.18] text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
