import React, { useState, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { ArrowUpRight, Sun, Moon, Menu, X, FileText, Terminal, Sparkles } from 'lucide-react';
import { PORTFOLIO_PHOTOS } from '../data/photos';
import { useTheme } from './ThemeContext';
import { smoothScrollTo } from './SmoothScroll';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  isTerminalMode: boolean;
  setIsTerminalMode: (val: boolean) => void;
  onOpenPdfModal: () => void;
  onOpenAiDrawer: () => void;
}

const MENU_ITEMS = [
  { id: '#hero-section', label: 'HOME', num: '01' },
  { id: '#about', label: 'ABOUT', num: '02' },
  { id: '#experience-section', label: 'EXPERIENCE', num: '03' },
  { id: '#projects-section', label: 'PROJECTS', num: '04' },
  { id: '#skills-section', label: 'SKILLS', num: '05' },
  { id: '#contact-section', label: 'CONTACT', num: '06' }
];

export const Navbar: React.FC<NavbarProps> = ({
  isTerminalMode,
  setIsTerminalMode,
  onOpenPdfModal,
  onOpenAiDrawer
}) => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [talkHover, setTalkHover] = useState(false);
  const [themeHover, setThemeHover] = useState(false);
  const avatar = PORTFOLIO_PHOTOS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const talkSpring = useSpring({
    transform: talkHover ? 'translateY(-1px) scale(1.03)' : 'translateY(0px) scale(1)',
    config: { tension: 320, friction: 20 }
  });

  const themeSpring = useSpring({
    transform: themeHover ? 'translateY(-1px) scale(1.03)' : 'translateY(0px) scale(1)',
    config: { tension: 320, friction: 20 }
  });

  const drawerSpring = useSpring({
    opacity: menuOpen ? 1 : 0,
    transform: menuOpen ? 'translateY(0px) scale(1)' : 'translateY(-10px) scale(0.97)',
    config: { tension: 280, friction: 24 }
  });

  const handleNavigate = (selector: string) => {
    setMenuOpen(false);
    if (isTerminalMode) setIsTerminalMode(false);
    smoothScrollTo(selector);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* Left: Circular avatar + DHANUSH. wordmark */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#hero-section');
          }}
          className="pointer-events-auto inline-flex items-center gap-3 px-2 py-1.5 pr-4 rounded-full border border-[var(--color-border)] bg-[var(--color-nav-bg)] backdrop-blur-md hover:border-[var(--color-accent)] transition-colors"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[var(--color-border)] bg-[var(--color-bg-alt)]">
            <img
              src={avatar.url}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = avatar.fallbackUrl;
              }}
              alt="Dhanush Gopi Kavala"
              className="w-full h-full object-cover object-[center_14%]"
            />
          </span>
          <span className="text-sm font-bold tracking-[-0.03em] text-[var(--color-text)] whitespace-nowrap">
            DHANUSH<span className="text-[var(--color-accent)]">.</span>
          </span>
        </a>

        {/* Right: Pill controls */}
        <div className="pointer-events-auto relative flex items-center gap-2 sm:gap-2.5">
          {/* Theme toggle pill */}
          <animated.button
            style={themeSpring}
            onMouseEnter={() => setThemeHover(true)}
            onMouseLeave={() => setThemeHover(false)}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="btn-pill-outline inline-flex items-center gap-2 px-3.5 sm:px-4 h-10 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </animated.button>

          {/* LET'S TALK magnetic arrow pill */}
          <Magnetic maxOffset={6} className="hidden sm:inline-flex">
            <animated.button
              style={talkSpring}
              onMouseEnter={() => setTalkHover(true)}
              onMouseLeave={() => setTalkHover(false)}
              onClick={() => handleNavigate('#contact-section')}
              className="inline-flex items-center gap-2 px-5 h-10 rounded-full btn-pill-primary text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer whitespace-nowrap"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </animated.button>
          </Magnetic>

          {/* MENU trigger pill */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-pill-outline inline-flex items-center gap-2 px-4 h-10 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer whitespace-nowrap"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>

          {/* Desktop floating spring-animated card drawer */}
          {menuOpen && (
            <>
              <button
                aria-label="Close menu backdrop"
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-40 bg-black/25 sm:bg-transparent cursor-default"
              />

              {/* Desktop Card */}
              <animated.nav
                style={drawerSpring}
                aria-label="Main navigation"
                className="hidden sm:block absolute top-14 right-0 z-50 w-72 rounded-3xl border border-[var(--color-border)] bg-[var(--color-nav-surface)] backdrop-blur-xl p-5 shadow-2xl"
              >
                <div className="space-y-1">
                  {MENU_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-[var(--color-text)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-accent)] transition-colors cursor-pointer group"
                    >
                      <span className="text-sm font-medium tracking-[0.14em]">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--color-text-subtle)] group-hover:text-[var(--color-accent)] tnum">
                        {item.num}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--color-border)] grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenPdfModal();
                    }}
                    className="flex flex-col items-center gap-1 py-2 rounded-xl border border-[var(--color-border)] text-[10px] tracking-[0.12em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>CV</span>
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAiDrawer();
                    }}
                    className="flex flex-col items-center gap-1 py-2 rounded-xl border border-[var(--color-border)] text-[10px] tracking-[0.12em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI</span>
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setIsTerminalMode(!isTerminalMode);
                    }}
                    className="flex flex-col items-center gap-1 py-2 rounded-xl border border-[var(--color-border)] text-[10px] tracking-[0.12em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>CLI</span>
                  </button>
                </div>
              </animated.nav>
            </>
          )}
        </div>
      </div>

      {/* Full-screen mobile navigation drawer */}
      {menuOpen && (
        <animated.nav
          style={drawerSpring}
          aria-label="Mobile navigation"
          className="sm:hidden pointer-events-auto fixed inset-0 z-40 bg-[var(--color-bg)] flex flex-col justify-between px-6 pt-28 pb-10"
        >
          <div className="space-y-2">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className="w-full flex items-baseline justify-between py-3.5 border-b border-[var(--color-border)] text-left text-[var(--color-text)] cursor-pointer"
              >
                <span className="text-3xl font-semibold tracking-[-0.04em]">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-[var(--color-text-subtle)] tnum">
                  {item.num}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenPdfModal();
              }}
              className="btn-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenAiDrawer();
              }}
              className="btn-pill-outline inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                setIsTerminalMode(!isTerminalMode);
              }}
              className="btn-pill-outline inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CLI</span>
            </button>
          </div>
        </animated.nav>
      )}
    </header>
  );
};
