import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Plain-English About Summary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
              About
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[52ch]">
              {RESUME_DATA.personal.summary}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-[52ch]">
              Outside of shipping web apps, I practice data structures and algorithms regularly in Java and C++ and care a lot about keeping interfaces readable, fast, and free of visual clutter.
            </p>
            <div className="pt-2">
              <a
                href={RESUME_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>View GitHub profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Education list */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-5">
              <GraduationCap className="w-4 h-4 text-slate-400" />
              <h3 className="text-base font-medium text-slate-100">
                Education
              </h3>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {RESUME_DATA.education.map((edu) => (
                <div key={edu.institution} className="py-5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h4 className="text-sm sm:text-base font-medium text-slate-100">
                      {edu.institution}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 tnum shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm">
                    <p className="text-slate-300">{edu.degree}</p>
                    <p className="font-mono text-xs text-sky-400 tnum shrink-0">
                      {edu.score}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500">
                    {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
