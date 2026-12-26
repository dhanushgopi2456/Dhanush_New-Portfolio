import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const CodingProfiles: React.FC = () => {
  return (
    <section
      id="coding-profiles"
      className="py-20 sm:py-24 bg-[var(--color-bg)] border-t border-[var(--color-border)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow-meta mb-3">ALGORITHMS &amp; DSA</p>
            <h2 className="display-tight font-semibold text-[clamp(1.9rem,4vw,3.2rem)] text-[var(--color-text)]">
              Problem Solving
            </h2>
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            900+ DSA problems solved in Java and C++.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[var(--color-border)]">
          {RESUME_DATA.codingProfiles.map((profile, idx) => (
            <a
              key={profile.id}
              href={profile.profileUrl}
              target="_blank"
              rel="noreferrer"
              className={`group py-7 sm:px-6 first:sm:pl-0 border-b border-[var(--color-border)] ${
                idx < 3 ? 'lg:border-r' : ''
              } flex flex-col justify-between gap-5 transition-colors hover:bg-[var(--color-bg-alt)]`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                    {profile.platform}
                  </h3>
                  <p className="text-xs font-mono text-[var(--color-text-subtle)] mt-0.5">
                    @{profile.username}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-text-subtle)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              <div>
                <p className="text-3xl font-semibold display-tight text-[var(--color-text)] tnum">
                  {profile.solvedCount}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {profile.ratingOrRank}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
