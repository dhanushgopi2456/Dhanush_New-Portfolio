import React, { useState } from 'react';
import { Menu, X, Terminal, FileText, Command, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
  isTerminalMode: boolean;
  setIsTerminalMode: (val: boolean) => void;
  onOpenPdfModal: () => void;
  onOpenAiDrawer: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  isTerminalMode,
  setIsTerminalMode,
  onOpenPdfModal,
  onOpenAiDrawer,
  onOpenCommandPalette
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    if (isTerminalMode) setIsTerminalMode(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#090a0f]/85 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav('hero');
          }}
          className="text-sm font-semibold tracking-tight text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          Dhanush Gopi Kavala
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id && !isTerminalMode;
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenCommandPalette}
            title="Open command palette (Ctrl+K)"
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-slate-100 border border-white/[0.08] hover:border-white/[0.16] transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="font-mono">K</span>
          </button>

          <button
            onClick={() => setIsTerminalMode(!isTerminalMode)}
            title={isTerminalMode ? 'Exit terminal mode' : 'Open CLI terminal'}
            aria-label="Toggle terminal mode"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 border border-white/[0.08] hover:border-white/[0.16] transition-colors cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenAiDrawer}
            title="Ask resume assistant"
            aria-label="Open resume assistant"
            className="p-2 rounded-lg text-slate-400 hover:text-sky-300 border border-white/[0.08] hover:border-sky-400/30 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenPdfModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-sm font-medium transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0b0d14] px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                activeSection === link.id && !isTerminalMode
                  ? 'text-white bg-white/[0.06] font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}

          <div className="pt-3 mt-3 border-t border-white/[0.08] flex flex-wrap gap-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenPdfModal();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 text-slate-950 text-sm font-medium cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenAiDrawer();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.1] text-slate-200 text-sm cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Ask AI</span>
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                setIsTerminalMode(!isTerminalMode);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.1] text-slate-200 text-sm cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>CLI</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
