import React from 'react';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { MaskedHeading } from './MaskedHeading';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact-section"
      className="py-28 sm:py-40 bg-[var(--color-bg)] border-t border-[var(--color-border)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <p className="eyebrow-meta mb-6">
          have a project or role in mind?
        </p>

        <MaskedHeading
          ariaLabel="let's talk."
          className="display-tighter font-semibold text-[clamp(3.8rem,15vw,13rem)] text-[var(--color-text)] py-2"
        >
          let&apos;s talk<span className="text-[var(--color-accent)]">.</span>
        </MaskedHeading>

        <div className="mt-8 sm:mt-10">
          <a
            href={`mailto:${RESUME_DATA.personal.email}`}
            className="inline-block text-lg sm:text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[var(--color-text)] border-b-2 border-[var(--color-accent)] pb-1 hover:text-[var(--color-accent)] transition-colors break-all"
          >
            {RESUME_DATA.personal.email}
          </a>
          <p className="mt-3 text-xs sm:text-sm text-[var(--color-text-subtle)] tnum">
            {RESUME_DATA.personal.phone} · {RESUME_DATA.personal.location}
          </p>
        </div>

        {/* Dual Pill CTAs */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={`mailto:${RESUME_DATA.personal.email}?subject=Opportunity%20for%20Dhanush%20Gopi%20Kavala`}
            className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
          >
            <Mail className="w-4 h-4" />
            <span>Send Email</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={RESUME_DATA.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-pill-outline inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
          >
            <Linkedin className="w-4 h-4" />
            <span>Connect on LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
