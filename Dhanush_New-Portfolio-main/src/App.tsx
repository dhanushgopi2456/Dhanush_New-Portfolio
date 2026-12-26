import React, { useState, useEffect, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { InteractiveSkills } from './components/InteractiveSkills';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { CodingProfiles } from './components/CodingProfiles';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

// Lazy-load optional modals & drawers to keep initial JS bundle fast
const ResumePdfModal = React.lazy(() => import('./components/ResumePdfModal').then(m => ({ default: m.ResumePdfModal })));
const TerminalView = React.lazy(() => import('./components/TerminalView').then(m => ({ default: m.TerminalView })));
const AiAssistantDrawer = React.lazy(() => import('./components/AiAssistantDrawer').then(m => ({ default: m.AiAssistantDrawer })));
const CommandPalette = React.lazy(() => import('./components/CommandPalette').then(m => ({ default: m.CommandPalette })));

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isTerminalMode, setIsTerminalMode] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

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

  // Track active section on scroll for header nav highlight
  useEffect(() => {
    if (isTerminalMode) return;

    const sectionIds = [
      'hero',
      'experience',
      'skills',
      'projects',
      'about',
      'coding-profiles',
      'certifications',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isTerminalMode]);

  const handleExploreClick = () => {
    setActiveSection('projects');
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isTerminalMode) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#090a0f] flex items-center justify-center font-mono text-sm text-slate-400">
            Loading terminal...
          </div>
        }
      >
        <TerminalView onExitTerminal={() => setIsTerminalMode(false)} />
      </Suspense>
    );
  }

  return (
    <div className="site-backdrop min-h-screen text-slate-100 selection:bg-sky-500/30 selection:text-white">
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isTerminalMode={isTerminalMode}
        setIsTerminalMode={setIsTerminalMode}
        onOpenPdfModal={() => setIsPdfModalOpen(true)}
        onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      <main>
        <Hero
          onOpenPdfModal={() => setIsPdfModalOpen(true)}
          onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
          onExploreClick={handleExploreClick}
        />
        <ExperienceTimeline />
        <InteractiveSkills />
        <Projects />
        <About />
        <CodingProfiles />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {isCommandPaletteOpen && (
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onNavigateSection={(secId) => {
              setActiveSection(secId);
              const el = document.getElementById(secId);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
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
  );
}
