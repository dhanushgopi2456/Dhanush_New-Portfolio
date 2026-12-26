import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESUME_DATA } from '../data/resumeData';
import { MaskedHeading } from './MaskedHeading';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-reveal-row', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience-section"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[var(--color-bg)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="eyebrow-meta mb-3">EXPERIENCE</p>
            <MaskedHeading className="display-tight font-semibold text-[clamp(2.2rem,5vw,4.5rem)] text-[var(--color-text)]">
              Where I&apos;ve Built
            </MaskedHeading>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] max-w-sm">
            Bootcamp engineering, full-stack MERN development, and technical leadership.
          </p>
        </div>

        {/* Clean editorial row list with zero-reflow GPU hover slide + scaleX underline */}
        <div className="pj-list">
          {RESUME_DATA.experience.map((exp, idx) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="exp-reveal-row pj-row pj-row-hover py-9 sm:py-12"
            >
              <div className="pj-row-inner grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Index & Dates */}
                <div className="lg:col-span-3 space-y-1.5">
                  <span className="text-xs font-mono text-[var(--color-accent)] tnum block">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm font-medium text-[var(--color-text)] tnum">
                    {exp.period}
                  </p>
                  <p className="text-xs text-[var(--color-text-subtle)]">
                    {exp.location}
                  </p>
                </div>

                {/* Role, Company, Impact Bullets & Stack */}
                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <h3 className="pj-title text-xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--color-text)] leading-tight">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--color-accent)]">
                      {exp.company}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed max-w-[70ch] list-disc pl-4">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-alt)] text-xs text-[var(--color-text-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
