import React from 'react';
import { motion } from 'motion/react';
import { RESUME_DATA } from '../data/resumeData';
import { MaskedHeading } from './MaskedHeading';

export const InteractiveSkills: React.FC = () => {
  return (
    <section
      id="skills-section"
      className="py-24 sm:py-32 bg-[var(--color-bg)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="eyebrow-meta mb-3">CAPABILITIES &amp; STACK</p>
            <MaskedHeading className="display-tight font-semibold text-[clamp(2.2rem,5vw,4.5rem)] text-[var(--color-text)]">
              Skills
            </MaskedHeading>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] max-w-sm">
            Engineering, UI design, and applied GenAI technologies used day to day.
          </p>
        </div>

        {/* Clean horizontal typographic rows with tight 0.06s stagger */}
        <div className="pj-list">
          {RESUME_DATA.skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="pj-row py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4">
                <span className="text-[11px] font-mono text-[var(--color-accent)] tnum block mb-1.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[var(--color-text)]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--color-text-subtle)] leading-relaxed max-w-xs">
                  {group.summary}
                </p>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2 md:pt-5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-alt)] text-xs sm:text-sm text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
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
