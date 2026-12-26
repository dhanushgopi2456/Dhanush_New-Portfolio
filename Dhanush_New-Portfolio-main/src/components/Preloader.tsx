import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_PHOTOS } from '../data/photos';

interface PreloaderProps {
  onComplete: () => void;
}

const LOADER_PHRASES = ['DHANUSH GOPI', 'FULL STACK & AI'];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const avatar = PORTFOLIO_PHOTOS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const phraseTimer = window.setTimeout(() => {
      setPhraseIndex(1);
    }, 620);

    const exitTimer = window.setTimeout(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = prevOverflow;
            onComplete();
          }
        });

        tl.to(contentRef.current, {
          opacity: 0,
          y: -18,
          duration: 0.32,
          ease: 'power2.out'
        }).to(
          containerRef.current,
          {
            y: '-100%',
            duration: 0.78,
            ease: 'power3.out'
          },
          '-=0.12'
        );
      }, containerRef);

      return () => ctx.revert();
    }, 1220);

    // Hard safety fallback in case timers get throttled
    const safetyTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, 2600);

    return () => {
      window.clearTimeout(phraseTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] bg-[#111111] text-[#F9F8FF] flex items-center justify-center will-change-transform"
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center gap-6 px-6 text-center"
      >
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-white/15 bg-neutral-900">
          <img
            src={avatar.url}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = avatar.fallbackUrl;
            }}
            alt="Dhanush Gopi Kavala"
            className="w-full h-full object-cover object-[center_14%]"
          />
        </div>

        <div className="h-6 flex items-center justify-center overflow-hidden">
          <span
            key={phraseIndex}
            className="text-xs sm:text-sm font-medium tracking-[0.28em] uppercase text-[#F9F8FF] transition-opacity duration-300"
          >
            {LOADER_PHRASES[phraseIndex]}
          </span>
        </div>
      </div>
    </div>
  );
};
