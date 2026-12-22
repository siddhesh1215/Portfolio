import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { AssureFiVisual, JournalAppVisual } from './ProjectVisuals';
import { Reveal } from './Reveal';

const ProjectThumbnail: React.FC<{ theme: ProjectItem['theme'] }> = ({ theme }) =>
  theme === 'assurefi' ? <AssureFiVisual /> : <JournalAppVisual />;

export const Projects: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.78, 560);
    el.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="relative bg-[#0C0C0C] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#E50914]/[0.08] blur-[150px]"
      />

      <div className="section-container relative z-10">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Originals &amp; Builds</span>
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#B3B3B3]">
              Browse project highlights in a horizontal showcase—open any title for full engineering details.
            </p>
          </div>

          {/* Netflix-style carousel controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label="Scroll projects left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#181818] text-white transition-all hover:border-[#E50914] hover:bg-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label="Scroll projects right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#181818] text-white transition-all hover:border-[#E50914] hover:bg-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        {/* Horizontal Netflix-inspired carousel track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2"
        >
          {projects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.1}
              className="w-[88vw] max-w-[580px] shrink-0 snap-start sm:w-[76vw] lg:w-[calc(50%-12px)] lg:max-w-none"
            >
              <article className="group cinema-card-hover flex h-full flex-col overflow-hidden rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5">
                {/* Thumbnail with subtle cinematic hover overlay */}
                <div className="relative overflow-hidden rounded-xl">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <ProjectThumbnail theme={project.theme} />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#080808]/95 via-[#080808]/40 to-transparent px-4 pb-3 pt-10 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded bg-[#E50914] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white">
                      {project.releaseTag}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/85">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#E50914]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">
                    {project.shortDescription}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#101010] px-2.5 py-1 font-mono text-[11px] text-white/85 transition-colors hover:border-[#E50914]/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card actions */}
                  <div className="mt-auto pt-7">
                    <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary !px-4 !py-2.5 text-xs"
                      >
                        <Info className="h-3.5 w-3.5" />
                        <span>View Details</span>
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open ${project.title} GitHub repository`}
                          className="btn-secondary !px-4 !py-2.5 text-xs"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub Repository</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#B3B3B3]" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          aria-disabled="true"
                          title="Repository URL not yet supplied"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#7A7A7A]"
                        >
                          <Github className="h-4 w-4" />
                          <span>Repository Pending</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Netflix-style View Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E50914]/35 bg-[#141414] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080808]/90 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-4 sm:p-6">
                <ProjectThumbnail theme={selectedProject.theme} />

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#E50914] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white">
                    {selectedProject.releaseTag}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B3B3B3]">
                    {selectedProject.category}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-3xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E50914]">
                  {selectedProject.subtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {selectedProject.description.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#E5E5E5]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/12 bg-[#181818] px-3 py-1 font-mono text-[11px] text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-5 !py-2.5 text-xs"
                    >
                      <Github className="h-4 w-4" />
                      <span>Open GitHub Repository</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#7A7A7A]"
                    >
                      <Github className="h-4 w-4" />
                      <span>Repository Link Pending</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn-secondary !px-4 !py-2.5 text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
