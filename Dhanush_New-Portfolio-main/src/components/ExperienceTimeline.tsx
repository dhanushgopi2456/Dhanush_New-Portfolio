import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Experience
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
            Internships and leadership roles spanning full-stack web applications, Python APIs, RAG/agent workflows, and student operations.
          </p>
        </div>

        {/* Crisp vertical editorial timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-white/[0.1] space-y-12">
          {RESUME_DATA.experience.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                  idx === 0
                    ? 'bg-sky-400 border-sky-300'
                    : 'bg-[#090a0f] border-slate-500'
                }`}
              />

              {/* Header row: Role / Company + Dates / Location */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-50 leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-sm sm:text-base text-sky-400 font-medium mt-0.5">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs font-mono text-slate-400 shrink-0 tnum">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Impact bullets */}
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[68ch] list-disc pl-4 marker:text-slate-600">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>

              {/* Subtle grouped stack tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.tech.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
