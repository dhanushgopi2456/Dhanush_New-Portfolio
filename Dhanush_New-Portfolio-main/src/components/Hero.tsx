import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { smoothScrollTo } from './SmoothScroll';
import { Magnetic } from './Magnetic';

interface HeroProps {
  onOpenPdfModal: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPdfModal, onExploreClick }) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Background Portrait Image — framed cleanly on the right on desktop */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <motion.img
          src="/dhanush_suit.jpg"
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.78 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 right-0 w-full lg:w-[68%] h-full object-cover object-[center_18%] will-change-transform"
        />
        {/* Left-edge blend mask so portrait dissolves smoothly into the canvas */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[62%]"
          style={{
            background:
              'linear-gradient(90deg, var(--color-bg) 0%, var(--color-bg) 42%, var(--color-scrim-start) 64%, transparent 100%)'
          }}
        />
      </div>

      {/* Directional readability scrim adapting to dark/light theme */}
      <div className="hero-scrim absolute inset-0 pointer-events-none" />
      <div className="hero-scrim-bottom absolute bottom-0 inset-x-0 h-36 pointer-events-none" />

      {/* Left-aligned editorial typography */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-10 pt-28 pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow-meta mb-5"
          >
            HELLO, I&apos;M DHANUSH
          </motion.p>

          <h1 className="display-tighter font-semibold text-[clamp(3.2rem,8.4vw,7.2rem)] uppercase text-[var(--color-text)] break-words">
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              FULL STACK
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              &amp; GENAI
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="block font-normal text-[var(--color-text-muted)]"
            >
              ENGINEER
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-[var(--color-text-muted)] max-w-[46ch] leading-relaxed"
          >
            Designing clean interfaces and building scalable full-stack &amp; AI systems.
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <Magnetic maxOffset={6}>
              <button
                onClick={() => {
                  onExploreClick();
                  smoothScrollTo('#projects-section');
                }}
                className="btn-pill-primary inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Magnetic>

            <button
              onClick={onOpenPdfModal}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text)] border-b border-[var(--color-text)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] pb-1 transition-colors cursor-pointer"
            >
              <span>Download CV</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
