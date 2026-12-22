import React from 'react';

interface LeetCodeIconProps {
  className?: string;
}

export const LeetCodeIcon: React.FC<LeetCodeIconProps> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.5 4.2 6.8 10.9a2.8 2.8 0 0 0 0 4l4.1 4.1a2.8 2.8 0 0 0 4 0l2.8-2.8" />
    <path d="M11.6 13.1h8.1" />
    <path d="M15.8 6.5 13.5 4.2" />
  </svg>
);
