import React, { useState, Suspense } from 'react';
import { ArrowUpRight, Github, ExternalLink, Play } from 'lucide-react';
import { RESUME_DATA, Project } from '../data/resumeData';
import { MaskedHeading } from './MaskedHeading';

const ProjectTheaterModal = React.lazy(() =>
  import('./ProjectTheaterModal').then((m) => ({ default: m.ProjectTheaterModal }))
);

export const Projects: React.FC = () => {
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  return (
    <section
      id="projects-section"
      className="py-24 sm:py-32 bg-[var(--color-bg)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="eyebrow-meta mb-3">SELECTED WORK</p>
            <MaskedHeading className="display-tight font-semibold text-[clamp(2.2rem,5vw,4.5rem)] text-[var(--color-text)]">
              Projects
            </MaskedHeading>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] max-w-sm">
            Live full-stack web apps, AI evaluation pipelines, and published computer vision work.
          </p>
        </div>

        {/* Editorial numbered rows with zero-reflow GPU translate + scaleX underline */}
        <div className="pj-list">
          {RESUME_DATA.projects.map((proj, idx) => (
            <article
              key={proj.id}
              className="pj-row pj-row-hover py-8 sm:py-11"
            >
              <div className="pj-row-inner grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                {/* Number */}
                <div className="lg:col-span-1 flex items-center justify-between lg:block">
                  <span className="text-sm font-mono font-medium text-[var(--color-text-subtle)] tnum">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="lg:hidden text-xs text-[var(--color-text-subtle)] uppercase tracking-[0.18em]">
                    {proj.category}
                  </span>
                </div>

                {/* Title + concise description + stack */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="pj-title text-2xl sm:text-4xl font-semibold tracking-[-0.04em] text-[var(--color-text)] leading-tight">
                      {proj.title}
                    </h3>
                    <span className="hidden lg:inline text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-subtle)]">
                      {proj.category}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed max-w-[64ch]">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-[var(--color-text-subtle)]">
                    {proj.techStack.map((tech, tIdx) => (
                      <span key={tech}>
                        {tech}
                        {tIdx < proj.techStack.length - 1 ? ' /' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions + Diagonal Arrow */}
                <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-start lg:items-end justify-between gap-4 w-full">
                  <a
                    href={proj.demoUrl || proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${proj.title}`}
                    className="hidden lg:inline-flex items-center justify-center w-12 h-12 rounded-full border border-[var(--color-border)] text-[var(--color-text)]"
                  >
                    <ArrowUpRight className="pj-arrow w-5 h-5" />
                  </a>

                  <div className="flex flex-wrap items-center lg:justify-end gap-3 text-xs sm:text-sm">
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-pill-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium"
                      >
                        <span>{proj.demoLabel || 'Live Demo'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-outline inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                    {proj.featured && (
                      <button
                        onClick={() => setActiveDemoProject(proj)}
                        className="inline-flex items-center gap-1 text-xs text-[var(--color-text-subtle)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Preview</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Suspense fallback={null}>
          {activeDemoProject && (
            <ProjectTheaterModal
              project={activeDemoProject}
              onClose={() => setActiveDemoProject(null)}
            />
          )}
        </Suspense>
      </div>
    </section>
  );
};
