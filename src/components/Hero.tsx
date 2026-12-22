import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Play } from 'lucide-react';
import { floatingHeroTech, personalInfo } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useToast } from './ToastProvider';
import { SocialIconBar } from './SocialIconBar';
import { handleResumeDownload } from '../utils/actions';

const Scene3D = lazy(() => import('./Scene3D'));

const SceneLoader: React.FC = () => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="relative h-56 w-56 sm:h-72 sm:w-72">
      <div className="absolute inset-0 animate-pulse rounded-full border border-[#E50914]/35 bg-[#E50914]/[0.06]" />
      <div className="absolute inset-8 animate-spin-slow rounded-full border border-dashed border-[#E50914]/45" />
      <div className="absolute inset-[42%] rounded-full bg-[#E50914]/45 blur-md" />
    </div>
  </div>
);

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { showToast } = useToast();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      {/* Cinematic atmospheric lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-backdrop absolute inset-0 opacity-75" />
        <div className="absolute -left-44 top-0 h-[560px] w-[560px] rounded-full bg-[#E50914]/[0.14] blur-[150px]" />
        <div className="absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-[#B20710]/[0.14] blur-[150px]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080808] to-transparent" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Netflix-inspired cinematic hero intro */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0.05)} className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-6 w-1 rounded-full bg-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.9)]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E50914]">
                {personalInfo.greeting}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.14)}
              className="font-cinema text-6xl uppercase leading-[0.95] tracking-[0.04em] text-white sm:text-7xl xl:text-[92px]"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#B3B3B3] sm:text-sm"
            >
              {personalInfo.rolesLine}
            </motion.p>

            <motion.h2
              {...fadeUp(0.3)}
              className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-[34px]"
            >
              <span className="text-cinema-gradient">
                “{personalInfo.heroHeadline}”
              </span>
            </motion.h2>

            <motion.p
              {...fadeUp(0.38)}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#B3B3B3] sm:text-[17px]"
            >
              {personalInfo.heroSubtext}
            </motion.p>

            {/* Primary action buttons */}
            <motion.div
              {...fadeUp(0.46)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="btn-primary"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Explore My Work</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary"
              >
                <span>Let&apos;s Connect</span>
              </button>

              <button
                type="button"
                onClick={() => handleResumeDownload(showToast)}
                className="btn-ghost"
              >
                <Download className="h-4 w-4 text-[#E50914]" />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Social profiles */}
            <motion.div
              {...fadeUp(0.54)}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7A7A7A]">
                Profiles
              </span>
              <span className="h-px w-8 bg-[#E50914]/45" aria-hidden="true" />
              <SocialIconBar />
            </motion.div>
          </div>

          {/* Right column: crimson-and-obsidian 3D interactive centerpiece */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[360px] w-full max-w-[520px] items-center justify-center sm:h-[440px] lg:col-span-5 lg:h-[540px] lg:max-w-none"
          >
            <Suspense fallback={<SceneLoader />}>
              <Scene3D />
            </Suspense>

            {floatingHeroTech.map((tech) => (
              <motion.div
                key={tech.label}
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, y: [0, -8, 0] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        opacity: { duration: 0.6, delay: 0.7 + tech.delay * 0.2 },
                        y: {
                          duration: 5.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: tech.delay,
                        },
                      }
                }
                className={`pointer-events-none absolute hidden rounded-md border border-[#E50914]/30 bg-[#141414]/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.95)] backdrop-blur-md sm:flex sm:items-center sm:gap-2 ${tech.position}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
                {tech.label}
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={() => scrollToSection('#about')}
          aria-label="Scroll to About section"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="group mx-auto mt-10 flex flex-col items-center gap-2 text-[#7A7A7A] transition-colors hover:text-[#E50914] lg:mt-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
};
