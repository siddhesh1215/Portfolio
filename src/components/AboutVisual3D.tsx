import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Server, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Lightweight 3D-perspective editorial visual for the About section.
 * Uses CSS transforms and Framer Motion (avoids a second heavy WebGL context).
 */
export const AboutVisual3D: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_40%,rgba(229,9,20,0.2)_0%,rgba(20,20,20,0.92)_58%,#080808_100%)] p-6 sm:h-80"
    >
      {/* Subtle architectural rings */}
      <motion.div
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute h-56 w-56 rounded-full border border-dashed border-[#E50914]/35"
      />
      <motion.div
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="absolute h-40 w-40 rounded-full border border-white/15"
      />

      {/* Glowing core emblem */}
      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#E50914]/55 bg-[#121212]/90 shadow-[0_0_60px_-8px_rgba(229,9,20,0.6)] backdrop-blur-xl">
        <span className="font-cinema text-4xl tracking-wider text-white">
          SK<span className="text-[#E50914]">.</span>
        </span>
      </div>

      {/* Floating discipline chips */}
      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3] backdrop-blur-md">
        <Server className="h-3 w-3 text-[#E50914]" />
        <span>Backend</span>
      </div>

      <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3] backdrop-blur-md">
        <Sparkles className="h-3 w-3 text-[#E50914]" />
        <span>Agentic AI</span>
      </div>

      <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3] backdrop-blur-md">
        <Layers className="h-3 w-3 text-[#E50914]" />
        <span>Full Stack</span>
      </div>

      <div className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3] backdrop-blur-md">
        <Cpu className="h-3 w-3 text-[#E50914]" />
        <span>LLD &amp; SOLID</span>
      </div>
    </div>
  );
};
