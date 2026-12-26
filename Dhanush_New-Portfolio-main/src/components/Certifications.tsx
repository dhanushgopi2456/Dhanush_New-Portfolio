import React from 'react';
import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 bg-[var(--color-bg)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="eyebrow-meta mb-3">CREDENTIALS</p>
            <h2 className="display-tight font-semibold text-[clamp(1.9rem,4vw,3.4rem)] text-[var(--color-text)]">
              Certifications
            </h2>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] max-w-sm">
            Six verified credentials spanning AI agents, cloud DevOps, platform development, and Java DSA.
          </p>
        </div>

        <div className="pj-list">
          {RESUME_DATA.certifications.map((cert, idx) => (
            <div
              key={cert.badgeCode}
              className="pj-row py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 min-w-0">
                <span className="text-xs font-mono text-[var(--color-text-subtle)] tnum w-7 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-medium text-[var(--color-text)] tracking-[-0.02em]">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-subtle)] mt-0.5 tnum">
                    {cert.issuer} — {cert.date} · {cert.badgeCode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 shrink-0 text-xs uppercase tracking-[0.16em] sm:pl-0 pl-0">
                <a
                  href={cert.githubCertUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Certificate</span>
                </a>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:opacity-80 transition-opacity"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
