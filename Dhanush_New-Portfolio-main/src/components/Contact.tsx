import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = "let's talk.";

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-char', {
        yPercent: 105,
        opacity: 0,
        duration: 0.72,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="py-28 sm:py-40 bg-[var(--color-bg)] border-t border-[var(--color-border)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <p className="eyebrow-meta mb-6">
          have a project or role in mind?
        </p>

        <h2
          aria-label="let's talk."
          className="display-tighter font-semibold text-[clamp(3.8rem,15vw,13rem)] text-[var(--color-text)] overflow-hidden py-2"
        >
          {HEADLINE.split('').map((ch, idx) => (
            <span
              key={idx}
              className={`contact-char inline-block ${
                ch === '.' ? 'text-[var(--color-accent)]' : ''
              }`}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h2>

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
