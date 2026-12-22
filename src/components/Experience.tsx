import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Server,
} from 'lucide-react';
import { experiences } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

export const Experience: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="relative bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#B20710]/[0.1] blur-[140px]"
      />

      <div className="section-container relative z-10">
        <Reveal>
          <span className="section-eyebrow">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Timeline</span>
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Where I&apos;ve Built and Learned
          </h2>
          <p className="mt-3 max-w-xl text-base text-[#B3B3B3]">
            Professional backend engineering experience designing secure, documented, containerized APIs.
          </p>
        </Reveal>

        <div className="relative mt-14 max-w-4xl">
          {/* Netflix-red vertical timeline rail */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute bottom-2 left-4 top-2 w-[2px] bg-gradient-to-b from-[#E50914] via-[#B20710]/70 to-transparent sm:left-6"
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.12}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Glowing crimson timeline marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[9px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#E50914] bg-[#080808] shadow-[0_0_18px_rgba(229,9,20,0.9)] sm:left-[17px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
                  </div>

                  <TiltCard
                    maxTilt={4}
                    glowColor="rgba(229, 9, 20, 0.2)"
                    className="cinema-card-hover overflow-hidden rounded-2xl"
                  >
                    {/* Subtle visual banner strip */}
                    <div className="flex items-center justify-between border-b border-white/[0.08] bg-[linear-gradient(90deg,rgba(229,9,20,0.18)_0%,rgba(24,24,24,0.9)_65%)] px-6 py-4 sm:px-8">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E50914]/45 bg-[#121212] text-[#E50914]">
                          <Server className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D55]">
                            {exp.type}
                          </p>
                          <p className="font-display text-sm font-semibold text-white">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <div className="hidden items-center gap-2 rounded-md border border-white/12 bg-[#080808]/75 px-3 py-1.5 font-mono text-xs text-white/90 sm:inline-flex">
                        <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <h3 className="font-display text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="inline-flex w-fit items-center gap-1.5 font-mono text-xs text-[#B3B3B3] sm:hidden">
                          <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                          {exp.period}
                        </span>
                      </div>

                      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {exp.responsibilities.map((item, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E0E0E0]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#101010] px-3 py-1 font-mono text-[11px] font-medium text-[#B3B3B3] transition-colors hover:border-[#E50914]/50 hover:text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {exp.githubUrl && (
                        <div className="mt-7 border-t border-white/[0.08] pt-5">
                          <a
                            href={exp.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary !px-4 !py-2.5 text-xs"
                            title={`Open ${exp.company} repository on GitHub`}
                          >
                            <Github className="h-4 w-4 text-[#E50914]" />
                            <span>{exp.githubLabel ?? 'View GitHub Repository'}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#B3B3B3]" />
                          </a>
                        </div>
                      )}
                    </div>
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
