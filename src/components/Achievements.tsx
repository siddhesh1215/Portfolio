import React from 'react';
import {
  BadgeCheck,
  Cloud,
  Code2,
  Cpu,
  Database,
  Rocket,
  Trophy,
} from 'lucide-react';
import { achievements, certifications } from '../data/portfolio';
import type { AchievementItem, CertificationItem } from '../types/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const achievementIcons: Record<
  AchievementItem['icon'],
  React.FC<{ className?: string }>
> = {
  trophy: Trophy,
  code: Code2,
  rocket: Rocket,
};

const certIcons: Record<
  CertificationItem['icon'],
  React.FC<{ className?: string }>
> = {
  cpu: Cpu,
  cloud: Cloud,
  database: Database,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="relative bg-[#0C0C0C] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 h-[360px] w-[360px] rounded-full bg-[#E50914]/[0.07] blur-[140px]"
      />

      <div className="section-container relative z-10">
        <Reveal>
          <span className="section-eyebrow">
            <Trophy className="h-3.5 w-3.5" />
            <span>Recognition</span>
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Achievements &amp; Certifications
          </h2>
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#B3B3B3]">
              Achievements
            </h3>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {achievements.map((item, idx) => {
              const Icon = achievementIcons[item.icon];
              return (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <TiltCard
                    maxTilt={6}
                    glowColor="rgba(229, 9, 20, 0.2)"
                    className="cinema-card-hover h-full rounded-2xl p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E50914]/40 bg-[#E50914]/12 text-[#E50914]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">
                      {item.description}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <Reveal>
            <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#B3B3B3]">
              Certifications
            </h3>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {certifications.map((cert, idx) => {
              const Icon = certIcons[cert.icon];
              return (
                <Reveal key={cert.id} delay={idx * 0.08 + 0.08}>
                  <TiltCard
                    maxTilt={6}
                    glowColor="rgba(178, 7, 16, 0.24)"
                    className="cinema-card-hover flex h-full flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#101010] text-white">
                          <Icon className="h-5 w-5 text-[#E50914]" />
                        </div>
                        <BadgeCheck className="h-5 w-5 text-[#E50914]" />
                      </div>
                      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FF4D55]">
                        {cert.issuer}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                        {cert.title}
                      </h4>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
