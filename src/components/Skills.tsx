import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Atom,
  Binary,
  Blocks,
  BookOpen,
  Bot,
  Box,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  GitFork,
  Github,
  HardDrive,
  Layers,
  Leaf,
  Link2,
  Lock,
  Network,
  Palette,
  Plug,
  Route,
  Server,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Users,
  Webhook,
  Zap,
} from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const skillIconMap: Record<string, React.FC<{ className?: string }>> = {
  activity: Activity,
  atom: Atom,
  binary: Binary,
  blocks: Blocks,
  'book-open': BookOpen,
  bot: Bot,
  box: Box,
  cloud: Cloud,
  code: Code2,
  coffee: Coffee,
  cpu: Cpu,
  database: Database,
  'git-branch': GitBranch,
  'git-fork': GitFork,
  github: Github,
  'hard-drive': HardDrive,
  layers: Layers,
  leaf: Leaf,
  link: Link2,
  lock: Lock,
  network: Network,
  palette: Palette,
  plug: Plug,
  route: Route,
  server: Server,
  shield: ShieldCheck,
  sparkles: Sparkles,
  table: Table2,
  terminal: Terminal,
  users: Users,
  webhook: Webhook,
  zap: Zap,
};

export const Skills: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#E50914]/[0.08] blur-[140px]"
      />

      <div className="section-container relative z-10">
        <Reveal>
          <span className="section-eyebrow">
            <Cpu className="h-3.5 w-3.5" />
            <span>Capabilities</span>
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My Technology Universe
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#B3B3B3]">
            Technologies powering backend systems, AI &amp; LLM architectures, cloud infrastructure, and modern web applications.
          </p>
        </Reveal>

        {/* Category filter tabs */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                selectedId === 'all'
                  ? 'bg-[#E50914] text-white shadow-[0_8px_24px_-6px_rgba(229,9,20,0.75)]'
                  : 'border border-white/12 bg-[#141414] text-[#B3B3B3] hover:border-[#E50914]/55 hover:text-white'
              }`}
            >
              All
            </button>

            {skillCategories.map((category) => {
              const active = selectedId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(category.id)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active
                      ? 'bg-[#E50914] text-white shadow-[0_8px_24px_-6px_rgba(229,9,20,0.75)]'
                      : 'border border-white/12 bg-[#141414] text-[#B3B3B3] hover:border-[#E50914]/55 hover:text-white'
                  }`}
                >
                  {category.shortTitle}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Category cards with 3D tilt & red glow borders */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.34,
                  delay: selectedId === 'all' ? idx * 0.04 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={selectedId !== 'all' ? 'md:col-span-2 xl:col-span-3' : ''}
              >
                <TiltCard
                  maxTilt={5}
                  glowColor="rgba(229, 9, 20, 0.2)"
                  className="cinema-card-hover flex h-full flex-col rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#B3B3B3]">
                        {category.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#E50914]/35 bg-[#E50914]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF4D55]">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const Icon = skillIconMap[skill.iconKey] ?? Code2;
                      return (
                        <div
                          key={skill.name}
                          className="group/chip inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#101010] px-3 py-2 text-xs font-medium text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E50914]/55 hover:bg-[#E50914]/12"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#E50914] transition-transform duration-200 group-hover/chip:scale-110" />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
