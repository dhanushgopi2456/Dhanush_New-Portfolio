import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useTrail, animated } from '@react-spring/web';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { PORTFOLIO_PHOTOS } from '../data/photos';

const HEADING_WORDS = ['Building', 'Real', 'Digital', 'Systems'];

const SERVICES = [
  {
    num: '01',
    title: 'Frontend & UI Design',
    desc: 'React, Next.js, TypeScript, Tailwind CSS, dark/light design systems, Framer Motion, and accessible layouts.'
  },
  {
    num: '02',
    title: 'Backend & APIs',
    desc: 'Python (FastAPI, Django, Flask), Node.js, Express.js, Core Java, REST APIs, JWT auth, and strict schema contracts.'
  },
  {
    num: '03',
    title: 'AI & GenAI Engineering',
    desc: 'RAG pipelines, autonomous AI agents, prompt engineering, LLM-as-a-Judge evals, and MCP integrations.'
  },
  {
    num: '04',
    title: 'Cloud & Databases',
    desc: 'PostgreSQL, MySQL, MongoDB, Redis caching, Docker containers, Git workflows, and CI/CD deployments.'
  }
];

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portrait = PORTFOLIO_PHOTOS[0];

  // Scroll-linked SVG "Skiggle" gradient path
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  const pathLength = useTransform(scrollYProgress, [0.05, 0.75], [0, 1]);

  // React Spring Trail reveal for section heading
  const { ref: headingRef, inView: headingInView } = useInView({
    triggerOnce: true,
    threshold: 0.25
  });

  const trail = useTrail(HEADING_WORDS.length, {
    opacity: headingInView ? 1 : 0,
    transform: headingInView ? 'translateY(0px)' : 'translateY(28px)',
    config: { tension: 240, friction: 26 }
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Scroll-linked SVG Skiggle gradient stroke */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 inset-x-0 flex justify-center opacity-50 overflow-hidden"
      >
        <svg
          className="w-full max-w-[1440px] h-52 sm:h-72"
          viewBox="0 0 1200 220"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="skiggle-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.15" />
              <stop offset="45%" stopColor="var(--color-accent)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="var(--color-accent-soft)" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <motion.path
            d="M -20 140 C 160 20, 320 210, 520 95 C 720 -15, 880 200, 1080 85 C 1140 50, 1185 65, 1230 95"
            stroke="url(#skiggle-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Eyebrow + Trail Spring Heading */}
        <div ref={headingRef} className="mb-14 sm:mb-20 max-w-4xl">
          <p className="eyebrow-meta mb-4">ABOUT ME</p>
          <h2 className="display-tight font-semibold text-[clamp(2.4rem,6vw,5.25rem)] text-[var(--color-text)] flex flex-wrap gap-x-[0.26em] gap-y-1">
            {trail.map((style, i) => (
              <animated.span key={HEADING_WORDS[i]} style={style} className="inline-block">
                {HEADING_WORDS[i]}
              </animated.span>
            ))}
          </h2>
        </div>

        {/* Portrait left + concise intro & 2x2 grid right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] w-full max-w-md rounded-3xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-alt)]">
              <img
                src={portrait.url}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = portrait.fallbackUrl;
                }}
                alt="Dhanush Gopi Kavala portrait"
                className="w-full h-full object-cover object-[center_14%]"
              />
            </div>

            {/* Quiet profile metadata */}
            <div className="mt-5 max-w-md flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[var(--color-accent)]" />
                <span>B.Tech CSE, SVEC (2026) — 9.04 CGPA</span>
              </span>
              <a
                href={RESUME_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 max-w-[60ch]"
            >
              <p className="text-lg sm:text-xl text-[var(--color-text)] leading-relaxed font-normal">
                {RESUME_DATA.personal.summary}
              </p>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Based in {RESUME_DATA.personal.location}. Co-authored a published IEEE conference paper on YOLOv9 real-time object detection (AIDE-2024) and solved 900+ DSA problems across LeetCode, GeeksforGeeks, and Code360.
              </p>
            </motion.div>

            {/* 2x2 Editorial Services Grid */}
            <div className="about-inline-services_grid">
              {SERVICES.map((service) => (
                <div key={service.num} className="about-inline-services_cell">
                  <span className="text-[11px] font-mono text-[var(--color-accent)] tnum">
                    {service.num}
                  </span>
                  <h3 className="mt-2 text-base sm:text-lg font-semibold text-[var(--color-text)] tracking-[-0.02em]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
              {RESUME_DATA.personal.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-semibold text-[var(--color-text)] display-tight tnum">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
