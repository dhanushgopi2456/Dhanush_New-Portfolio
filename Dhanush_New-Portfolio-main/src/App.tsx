import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { SmoothScroll, smoothScrollTo } from './components/SmoothScroll';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { GradualBlur } from './components/GradualBlur';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Projects } from './components/Projects';
import { HorizontalScroll } from './components/HorizontalScroll';
import { InteractiveSkills } from './components/InteractiveSkills';
import { CodingProfiles } from './components/CodingProfiles';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const ResumePdfModal = React.lazy(() =>
  import('./components/ResumePdfModal').then((m) => ({ default: m.ResumePdfModal }))
);
const TerminalView = React.lazy(() =>
  import('./components/TerminalView').then((m) => ({ default: m.TerminalView }))
);
const AiAssistantDrawer = React.lazy(() =>
  import('./components/AiAssistantDrawer').then((m) => ({ default: m.AiAssistantDrawer }))
);
const CommandPalette = React.lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

function PortfolioShell() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isTerminalMode, setIsTerminalMode] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  // Global Command Palette Shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (isTerminalMode) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center font-mono text-sm text-[var(--color-text-muted)]">
            Loading terminal...
          </div>
        }
      >
        <TerminalView onExitTerminal={() => setIsTerminalMode(false)} />
      </Suspense>
    );
  }

  return (
    <SmoothScroll>
      {showPreloader && <Preloader onComplete={handlePreloaderDone} />}

      <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
        <ScrollProgressBar />
        <Navbar
          isTerminalMode={isTerminalMode}
          setIsTerminalMode={setIsTerminalMode}
          onOpenPdfModal={() => setIsPdfModalOpen(true)}
          onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
        />

        <main>
          <Hero
            onOpenPdfModal={() => setIsPdfModalOpen(true)}
            onExploreClick={() => smoothScrollTo('#projects-section')}
          />
          <About />
          <ExperienceTimeline />
          <Projects />
          <HorizontalScroll />
          <InteractiveSkills />
          <CodingProfiles />
          <Certifications />
          <Contact />
        </main>

        <Footer />

        {/* Fixed bottom-edge frosted blur overlay */}
        <GradualBlur divCount={6} curve="bezier" height="6rem" strength={2} />

        <Suspense fallback={null}>
          {isCommandPaletteOpen && (
            <CommandPalette
              isOpen={isCommandPaletteOpen}
              onClose={() => setIsCommandPaletteOpen(false)}
              onNavigateSection={(secId) => {
                const map: Record<string, string> = {
                  hero: '#hero-section',
                  about: '#about',
                  experience: '#experience-section',
                  projects: '#projects-section',
                  skills: '#skills-section',
                  'coding-profiles': '#coding-profiles',
                  certifications: '#certifications',
                  contact: '#contact-section'
                };
                smoothScrollTo(map[secId] || `#${secId}`);
              }}
              onOpenPdfModal={() => setIsPdfModalOpen(true)}
              onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
              soundEnabled={soundEnabled}
              setSoundEnabled={setSoundEnabled}
            />
          )}
        </Suspense>

        <Suspense fallback={null}>
          {isPdfModalOpen && (
            <ResumePdfModal
              isOpen={isPdfModalOpen}
              onClose={() => setIsPdfModalOpen(false)}
            />
          )}
        </Suspense>

        <Suspense fallback={null}>
          {isAiDrawerOpen && (
            <AiAssistantDrawer
              isOpen={isAiDrawerOpen}
              onClose={() => setIsAiDrawerOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}
