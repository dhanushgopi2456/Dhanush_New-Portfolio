import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, FileCheck2 } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Certifications
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Six verified credentials across AI agents, platform engineering, cloud DevOps, and algorithms.
          </p>
        </div>

        {/* Clean scannable credential table/list */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {RESUME_DATA.certifications.map((cert, idx) => (
            <motion.div
              key={cert.badgeCode}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.03,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="text-sm sm:text-base font-medium text-slate-100">
                    {cert.title}
                  </h3>
                  <span className="text-xs text-slate-400">{cert.issuer}</span>
                </div>
                <p className="text-xs font-mono text-slate-500 mt-1 tnum">
                  {cert.date} · {cert.badgeCode}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0 text-xs">
                <a
                  href={cert.githubCertUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Certificate</span>
                </a>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
