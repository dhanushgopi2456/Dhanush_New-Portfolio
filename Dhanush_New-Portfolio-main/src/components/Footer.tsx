import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { smoothScrollTo } from './SmoothScroll';
import { Magnetic } from './Magnetic';

export const Footer: React.FC = () => {
  const navLinks = [
    { label: 'Home', href: '#hero-section' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience-section' },
    { label: 'Projects', href: '#projects-section' },
    { label: 'Skills', href: '#skills-section' },
    { label: 'Contact', href: '#contact-section' }
  ];

  const liveProjects = RESUME_DATA.projects.filter((p) => p.featured);

  return (
    <footer
      id="main-footer"
      className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] pt-16 sm:pt-24 pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top grid: Social circles + Link columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 sm:pb-24 border-b border-[var(--color-border)]">
          <div className="lg:col-span-5 space-y-5">
            <p className="eyebrow-meta">CONNECT</p>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] max-w-sm leading-relaxed">
              Full Stack &amp; GenAI Engineer. B.Tech CSE, Sri Vasavi Engineering College (SVEC), 2026 — 9.04 CGPA.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Magnetic maxOffset={5}>
                <a
                  href={RESUME_DATA.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic maxOffset={5}>
                <a
                  href={RESUME_DATA.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic maxOffset={5}>
                <a
                  href={`mailto:${RESUME_DATA.personal.email}`}
                  aria-label="Email"
                  className="w-11 h-11 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Live Projects Column */}
          <div className="lg:col-span-4 space-y-4">
            <p className="eyebrow-meta">LIVE PROJECTS</p>
            <ul className="space-y-2.5 text-sm">
              {liveProjects.map((proj) => (
                <li key={proj.id}>
                  <a
                    href={proj.demoUrl || proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <p className="eyebrow-meta">NAVIGATION</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      smoothScrollTo(link.href);
                    }}
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant DHANUSH wordmark — responsive sizing so it never clips */}
        <div className="pt-10 sm:pt-14 pb-6 overflow-hidden">
          <p
            aria-hidden="true"
            className="w-full whitespace-nowrap text-[clamp(2.8rem,14.5vw,14rem)] font-bold leading-[0.88] tracking-[-0.06em] text-[var(--color-text)] select-none"
          >
            DHANUSH<span className="text-[var(--color-accent)]">.</span>
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--color-text-subtle)]">
          <span>&copy; {new Date().getFullYear()} Dhanush Gopi Kavala. All rights reserved.</span>
          <span>{RESUME_DATA.personal.location}</span>
        </div>
      </div>
    </footer>
  );
};
