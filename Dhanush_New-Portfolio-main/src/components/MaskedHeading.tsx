import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MaskedHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  ariaLabel?: string;
}

export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  children,
  className = '',
  as: Tag = 'h2',
  delay = 0,
  ariaLabel
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapperRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { y: '100%' },
        {
          y: '0%',
          duration: 0.7,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 86%',
            once: true
          }
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <Tag aria-label={ariaLabel} className={className}>
        <span ref={innerRef} className="block">
          {children}
        </span>
      </Tag>
    </div>
  );
};
