import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDown, Play, Pause } from 'lucide-react';
import { smoothScrollTo } from './SmoothScroll';

interface HeroProps {
  onOpenPdfModal: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPdfModal, onExploreClick }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.muted) {
      video.muted = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Fallback to muted playback if browser blocks unmuted play
          video.muted = true;
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[var(--color-bg)]"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src="/background-video.mp4"
        poster="/dhanush_suit.jpg"
        loop
        muted
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55 dark:opacity-55"
        aria-hidden="true"
      />

      {/* Subtle directional readability scrim adapting to dark/light mode */}
      <div className="hero-scrim absolute inset-0 pointer-events-none" />
      <div className="hero-scrim-bottom absolute bottom-0 inset-x-0 h-32 pointer-events-none" />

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

      {/* Bottom-right Play / Pause video pill */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onClick={handleToggleVideo}
        aria-label={isPlaying ? 'Pause background intro video' : 'Play background intro video with audio'}
        className="btn-pill-outline absolute bottom-7 right-5 sm:right-8 lg:right-10 z-20 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.22em] uppercase cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current" />
        )}
        <span>{isPlaying ? 'PAUSE VIDEO' : 'PLAY VIDEO'}</span>
      </motion.button>
    </section>
  );
};
