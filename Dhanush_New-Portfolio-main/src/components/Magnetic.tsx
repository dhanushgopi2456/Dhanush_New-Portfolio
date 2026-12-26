import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticProps {
  children: React.ReactNode;
  maxOffset?: number;
  className?: string;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  maxOffset = 6,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.25 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.25 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setEnabled(fineHover.matches && !reduced.matches);
    update();

    fineHover.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      fineHover.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clampedX = Math.max(-1, Math.min(1, relX)) * maxOffset;
    const clampedY = Math.max(-1, Math.min(1, relY)) * maxOffset;
    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!enabled) {
    return <span className={`inline-flex ${className}`}>{children}</span>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
};
