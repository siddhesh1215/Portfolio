import React from 'react';
import { navItems, personalInfo } from '../data/portfolio';
import { SocialIconBar } from './SocialIconBar';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-[760px] -translate-x-1/2 animate-pulse-slow rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.18)_0%,rgba(178,7,16,0.06)_48%,transparent_75%)] blur-3xl"
      />

      <div className="section-container relative z-10 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-baseline gap-0.5 font-cinema text-3xl tracking-wider text-white"
            >
              <span>{personalInfo.logoText}</span>
              <span className="text-[#E50914]">.</span>
            </a>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              {personalInfo.name}
            </p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#B3B3B3]">
              {personalInfo.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-medium text-[#B3B3B3] transition-colors hover:text-[#E50914]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <SocialIconBar size="sm" />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#7A7A7A] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            React • TypeScript • Three.js • Spring Boot
          </p>
        </div>
      </div>
    </footer>
  );
};
