import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowDownRight,
  FileText,
  Copy,
  Check
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { PORTFOLIO_PHOTOS } from '../data/photos';

interface HeroProps {
  onOpenPdfModal: () => void;
  onOpenAiDrawer: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenPdfModal,
  onExploreClick
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const portrait = PORTFOLIO_PHOTOS[0];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 space-y-6 min-w-0"
          >
            <div className="space-y-4">
              <p className="text-sm font-mono text-sky-400">
                Full Stack & GenAI Engineer · Bengaluru / Andhra Pradesh, India
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-50 leading-[1.08] break-words">
                Dhanush Gopi Kavala
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
                I build full-stack web apps, clean UI systems, and RAG/AI agent pipelines in React, Next.js, TypeScript, and Python. Recently finished a 2-month on-site engineering bootcamp at Think41 in Bengaluru.
              </p>
            </div>

            {/* Primary & secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>View projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/[0.12] hover:border-white/[0.24] text-slate-200 hover:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Resume</span>
              </button>
            </div>

            {/* Direct links row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm text-slate-400">
              <a
                href={RESUME_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-slate-100 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={RESUME_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-slate-100 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 hover:text-slate-100 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Mail className="w-4 h-4" />
                )}
                <span>{copiedEmail ? 'Email copied' : RESUME_DATA.personal.email}</span>
                {!copiedEmail && <Copy className="w-3.5 h-3.5 text-slate-500" />}
              </button>
            </div>
          </motion.div>

          {/* Right portrait column — clean, static, high-contrast */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 flex justify-start md:justify-end"
          >
            <div className="w-full max-w-[260px] sm:max-w-[280px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#11141f]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-slate-900">
                <img
                  src={portrait.url}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = portrait.fallbackUrl;
                  }}
                  alt="Dhanush Gopi Kavala"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_14%]"
                />
              </div>
              <div className="px-4 py-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">B.Tech CSE ’26</span>
                <span className="font-mono text-slate-400 tnum">9.04 CGPA</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet typographic summary strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6">
          {RESUME_DATA.personal.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl sm:text-3xl font-semibold text-slate-100 tnum tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm text-slate-300 mt-1">{stat.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
