import React, { useEffect, useState } from 'react';

interface GradualBlurProps {
  divCount?: number;
  height?: string;
  strength?: number;
  curve?: 'linear' | 'bezier';
}

export const GradualBlur: React.FC<GradualBlurProps> = ({
  divCount = 6,
  height = '6rem',
  strength = 2,
  curve = 'bezier'
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const hero = document.getElementById('hero-section');
      const footer = document.getElementById('main-footer');

      const heroPassed = hero
        ? window.scrollY > hero.offsetHeight * 0.45
        : window.scrollY > window.innerHeight * 0.45;

      const footerInView = footer
        ? footer.getBoundingClientRect().top < window.innerHeight * 0.92
        : false;

      setVisible(heroPassed && !footerInView);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility);
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  const layers = Array.from({ length: divCount }, (_, i) => {
    const progress = (i + 1) / divCount;
    const curved = curve === 'bezier' ? progress * progress * (3 - 2 * progress) : progress;
    const blurPx = +(curved * strength * 4).toFixed(2);
    const step = 100 / divCount;
    const p1 = Math.max(0, (i - 1) * step);
    const p2 = i * step;
    const p3 = (i + 1) * step;
    const p4 = Math.min(100, (i + 2) * step);

    return {
      index: i,
      blurPx,
      mask: `linear-gradient(to bottom, transparent ${p1}%, black ${p2}%, black ${p3}%, transparent ${p4}%)`
    };
  });

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-0 inset-x-0 z-30 pointer-events-none transition-opacity duration-500 ease-out"
      style={{
        height,
        opacity: visible ? 1 : 0
      }}
    >
      {layers.map((layer) => (
        <div
          key={layer.index}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${layer.blurPx}px)`,
            WebkitBackdropFilter: `blur(${layer.blurPx}px)`,
            maskImage: layer.mask,
            WebkitMaskImage: layer.mask
          }}
        />
      ))}
    </div>
  );
};
