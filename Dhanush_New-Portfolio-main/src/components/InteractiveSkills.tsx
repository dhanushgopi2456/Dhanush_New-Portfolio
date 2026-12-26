import React from 'react';
import { motion } from 'motion/react';
import { RESUME_DATA } from '../data/resumeData';

export const InteractiveSkills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Skills & stack
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
            Technologies and design practices I use to build interfaces, APIs, and applied AI systems.
          </p>
        </div>

        {/* Clean scannable typographic category rows */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {RESUME_DATA.skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4">
                <h3 className="text-sm sm:text-base font-medium text-slate-100">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {group.summary}
                </p>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-[#11141f] border border-white/[0.08] text-xs sm:text-sm text-slate-200 hover:border-sky-400/35 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
