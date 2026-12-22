import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { LeetCodeIcon } from './icons/LeetCodeIcon';

interface SocialIconBarProps {
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}

export const SocialIconBar: React.FC<SocialIconBarProps> = ({
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const buttonSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  const items = [
    {
      name: 'GitHub',
      href: personalInfo.socials.github,
      external: true,
      icon: Github,
      tooltip: 'GitHub Profile',
    },
    {
      name: 'LeetCode',
      href: personalInfo.socials.leetcode,
      external: true,
      icon: LeetCodeIcon,
      tooltip: 'LeetCode Profile',
    },
    {
      name: 'LinkedIn',
      href: personalInfo.socials.linkedin,
      external: true,
      icon: Linkedin,
      tooltip: 'LinkedIn Profile',
    },
    {
      name: 'Email',
      href: `mailto:${personalInfo.socials.email}`,
      external: false,
      icon: Mail,
      tooltip: personalInfo.socials.email,
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            {...(item.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
            title={item.tooltip}
            aria-label={item.tooltip}
            className={`group/social inline-flex items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] text-[#B3B3B3] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E50914]/65 hover:bg-[#E50914]/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
              showLabel ? 'px-3.5 py-2 text-xs font-medium' : buttonSize
            }`}
          >
            <Icon className="h-4 w-4 transition-colors group-hover/social:text-[#FF4D55]" />
            {showLabel && <span>{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
};
