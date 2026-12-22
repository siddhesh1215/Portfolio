import React from 'react';
import { Calendar, GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative bg-[#080808] py-24 sm:py-32">
      <div className="section-container relative z-10">
        <Reveal>
          <span className="section-eyebrow">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Foundation</span>
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Education
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.1}>
              <TiltCard
                maxTilt={5}
                glowColor="rgba(229, 9, 20, 0.18)"
                className="cinema-card-hover flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E50914]/35 bg-[#E50914]/12 text-[#E50914]">
                      <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#101010] px-4 py-2 text-right">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3]">
                        {edu.scoreLabel}
                      </p>
                      <p className="font-display text-xl font-bold text-white">
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#B3B3B3] sm:text-base">
                    {edu.degree}
                  </p>
                </div>

                {edu.period && (
                  <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-[#101010] px-3.5 py-2 font-mono text-xs text-white/85">
                    <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                    <span>{edu.period}</span>
                  </div>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="section-divider section-container mt-24 sm:mt-32" />
    </section>
  );
};
