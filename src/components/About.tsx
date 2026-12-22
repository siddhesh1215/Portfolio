import React from 'react';
import { Award, Code2, Server, Sparkles, Trophy } from 'lucide-react';
import { aboutContent } from '../data/portfolio';
import type { HighlightStat } from '../types/portfolio';
import { AboutVisual3D } from './AboutVisual3D';
import { Reveal } from './Reveal';
import { SocialIconBar } from './SocialIconBar';
import { TiltCard } from './TiltCard';

const iconMap: Record<HighlightStat['icon'], React.FC<{ className?: string }>> = {
  award: Award,
  code: Code2,
  trophy: Trophy,
  server: Server,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="relative bg-[#0C0C0C] py-24 sm:py-32">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Editorial narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                <span>About Me</span>
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {aboutContent.heading}
              </h2>
            </Reveal>

            <div className="mt-7 space-y-5">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.08 * (idx + 1)}>
                  <p className="text-base leading-[1.82] text-[#B3B3B3] sm:text-[17px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {[
                  'VIT Pune',
                  'B.Tech Information Technology',
                  'CGPA: 9.16',
                  'Backend Engineering',
                  'AI & Agentic Systems',
                  'Full Stack Development',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#181818] px-3.5 py-1.5 font-mono text-xs text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <SocialIconBar showLabel className="mt-7" />
            </Reveal>
          </div>

          {/* Right visual split */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <AboutVisual3D />
            </Reveal>
          </div>
        </div>

        {/* Highlight strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.highlights.map((stat, idx) => {
            const Icon = iconMap[stat.icon];
            return (
              <Reveal key={stat.id} delay={0.06 * idx + 0.1}>
                <TiltCard
                  maxTilt={6}
                  glowColor="rgba(229, 9, 20, 0.2)"
                  className="cinema-card-hover h-full rounded-2xl p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/35 bg-[#E50914]/12 text-[#E50914]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 font-display text-3xl font-bold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#B3B3B3]">
                    {stat.detail}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
