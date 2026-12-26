import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TEXT = 'i build scalable full-stack & ai applications.';

export const HorizontalScroll: React.FC = () => {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current!;
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const scrollTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${Math.max(getDistance(), window.innerHeight * 1.4)}`,
          invalidateOnRefresh: true
        }
      });

      const chars = track.querySelectorAll('.hs-char');
      chars.forEach((char) => {
        gsap.fromTo(
          char,
          { y: 26, rotate: 4, opacity: 0.25 },
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: char,
              containerAnimation: scrollTween,
              start: 'left 96%',
              end: 'left 68%',
              scrub: true
            }
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-label="Engineering statement"
      className="relative w-full overflow-hidden bg-[var(--color-bg-alt)] border-y border-[var(--color-border)]"
    >
      <div className="min-h-[45vh] md:min-h-screen flex items-center px-5 sm:px-8 lg:px-14">
        <div
          ref={trackRef}
          className="md:whitespace-nowrap text-[clamp(2.8rem,11vw,10rem)] font-semibold display-tighter text-[var(--color-text)] select-none will-change-transform"
        >
          {MARQUEE_TEXT.split('').map((ch, idx) => (
            <span
              key={idx}
              className={`hs-char inline-block ${
                ch === '&' || ch === '.' ? 'text-[var(--color-accent)]' : ''
              }`}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
