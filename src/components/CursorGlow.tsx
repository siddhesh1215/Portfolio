import React from 'react';
import { useMousePosition } from '../hooks/useMousePosition';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CursorGlow: React.FC = () => {
  const { x, y } = useMousePosition();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
    >
      <div
        className="absolute h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.13] blur-[120px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${x - 280}px, ${y - 280}px, 0)`,
          background:
            'radial-gradient(circle, rgba(229,9,20,0.68) 0%, rgba(178,7,16,0.22) 44%, transparent 72%)',
        }}
      />
    </div>
  );
};
