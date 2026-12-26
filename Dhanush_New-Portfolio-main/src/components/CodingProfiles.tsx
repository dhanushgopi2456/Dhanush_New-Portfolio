import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const CodingProfiles: React.FC = () => {
  return (
    <section id="coding-profiles" className="py-16 sm:py-20 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
              Problem solving
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              900+ DSA problems solved across competitive coding platforms in Java and C++.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESUME_DATA.codingProfiles.map((profile, idx) => (
            <motion.a
              key={profile.id}
              href={profile.profileUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="glass-surface glass-surface-hover rounded-xl p-5 flex flex-col justify-between gap-4 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-slate-100 group-hover:text-white transition-colors">
                    {profile.platform}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-colors" />
                </div>
                <p className="text-xs font-mono text-slate-500 mt-0.5">
                  @{profile.username}
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-slate-50 tnum tracking-tight">
                  {profile.solvedCount}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {profile.ratingOrRank}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
