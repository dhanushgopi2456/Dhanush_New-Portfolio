import React, { useState, Suspense } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Play, FileText } from 'lucide-react';
import { RESUME_DATA, Project } from '../data/resumeData';

const ProjectTheaterModal = React.lazy(() =>
  import('./ProjectTheaterModal').then((m) => ({ default: m.ProjectTheaterModal }))
);

export const Projects: React.FC = () => {
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  const primaryProjects = RESUME_DATA.projects.filter((p) => p.featured);
  const researchProject = RESUME_DATA.projects.find((p) => p.id === 'yolov9');

  return (
    <section id="projects" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Selected projects
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
            Production web applications and applied AI systems. Every project links directly to its live deployment and source repository.
          </p>
        </div>

        {/* Breathing 2-column project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {primaryProjects.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-slate-400 tnum">
                  <span className="text-sky-400">{proj.category}</span>
                  <span>{proj.date}</span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-50 leading-snug">
                    {proj.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {proj.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {proj.description}
                </p>

                <ul className="space-y-1.5 text-[13px] text-slate-400 leading-relaxed list-disc pl-4 marker:text-slate-600">
                  {proj.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx}>{bp}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean link actions */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <span>{proj.demoLabel || 'Live demo'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.1] hover:border-white/[0.2] text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <button
                  onClick={() => setActiveDemoProject(proj)}
                  className="inline-flex items-center gap-1.5 ml-auto text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  <span>Preview</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Research Paper / YOLOv9 editorial row */}
        {researchProject && (
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0e111b] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2.5 max-w-[65ch]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400 tnum">
                <span className="inline-flex items-center gap-1.5 text-indigo-300">
                  <FileText className="w-3.5 h-3.5" />
                  Published paper · AIDE-2024
                </span>
                <span>{researchProject.date}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-50">
                {researchProject.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {researchProject.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {researchProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col gap-2.5 shrink-0">
              {researchProject.demoUrl && (
                <a
                  href={researchProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Paper certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={researchProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-white/[0.1] hover:border-white/[0.2] text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.article>
        )}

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
