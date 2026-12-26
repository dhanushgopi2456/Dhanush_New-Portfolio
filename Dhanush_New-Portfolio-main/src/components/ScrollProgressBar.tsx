import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[70] h-[2px] origin-left pointer-events-none"
      style={{
        backgroundColor: 'var(--color-accent)',
        scaleX
      }}
    />
  );
};
