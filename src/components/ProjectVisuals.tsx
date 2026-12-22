import React from 'react';
import {
  Activity,
  Bot,
  Database,
  Layers,
  Lock,
  Radio,
  Server,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const AssureFiVisual: React.FC = () => (
  <div className="relative flex h-60 w-full items-center justify-center overflow-hidden rounded-xl border border-[#E50914]/25 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.26),rgba(20,20,20,0.96)_58%,#080808_100%)] p-5 sm:h-64">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          'linear-gradient(rgba(229,9,20,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '34px 34px',
      }}
    />

    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-20 animate-scanline bg-gradient-to-b from-transparent via-[#E50914]/20 to-transparent"
    />

    <svg
      viewBox="0 0 420 220"
      className="absolute inset-0 h-full w-full opacity-55"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="afRedLine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B20710" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FF3B44" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <g stroke="url(#afRedLine)" strokeWidth="1.2" fill="none">
        <path d="M72 60 L210 110 L348 56" strokeDasharray="4 4" />
        <path d="M78 164 L210 110 L344 166" />
        <path d="M210 38 L210 110" />
        <circle cx="210" cy="110" r="64" strokeOpacity="0.3" />
        <circle cx="210" cy="110" r="92" strokeOpacity="0.16" strokeDasharray="6 6" />
      </g>
      <g fill="#E50914">
        <circle cx="72" cy="60" r="3.5" />
        <circle cx="348" cy="56" r="3.5" />
        <circle cx="78" cy="164" r="3.5" />
        <circle cx="344" cy="166" r="3.5" />
        <circle cx="210" cy="38" r="3" fill="#FFFFFF" />
      </g>
    </svg>

    <div className="relative z-10 flex w-full max-w-md flex-col items-center justify-between gap-4">
      <div className="flex w-full items-center justify-between">
        <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E50914]/45 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF4D55]">
          <Radio className="h-3 w-3 animate-pulse" />
          <span>30s Monitor</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90">
          <Bot className="h-3 w-3 text-[#E50914]" />
          <span>LangGraph RAG</span>
        </div>
      </div>

      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E50914]/60 bg-[#121212]/92 shadow-[0_0_55px_-10px_rgba(229,9,20,0.65)] backdrop-blur-xl sm:h-24 sm:w-24">
        <div className="absolute -inset-2 rounded-[20px] border border-white/10" />
        <ShieldCheck className="h-9 w-9 text-[#E50914] sm:h-10 sm:w-10" />
      </div>

      <div className="grid w-full grid-cols-3 gap-2">
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080808]/85 px-2 py-1.5 font-mono text-[10px] text-[#B3B3B3]">
          <ShieldAlert className="h-3 w-3 text-[#E50914]" />
          <span className="truncate">Scan</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080808]/85 px-2 py-1.5 font-mono text-[10px] text-[#B3B3B3]">
          <Activity className="h-3 w-3 text-[#E50914]" />
          <span className="truncate">Liquidity</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080808]/85 px-2 py-1.5 font-mono text-[10px] text-[#B3B3B3]">
          <Layers className="h-3 w-3 text-white" />
          <span className="truncate">15+ Tokens</span>
        </div>
      </div>
    </div>
  </div>
);

export const JournalAppVisual: React.FC = () => (
  <div className="relative flex h-60 w-full items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-[radial-gradient(ellipse_at_top,rgba(178,7,16,0.28),rgba(20,20,20,0.96)_60%,#080808_100%)] p-5 sm:h-64">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-22"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(229,9,20,0.16) 1px, transparent 1px)',
        backgroundSize: '34px 34px',
      }}
    />

    <div className="relative z-10 flex w-full max-w-md flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E50914]/40 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF4D55]">
          <Lock className="h-3 w-3" />
          <span>Spring Security</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90">
          <span>REST • CRUD</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#121212]/92 p-3.5 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.95)] backdrop-blur-xl">
        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-lg border border-[#E50914]/35 bg-[#E50914]/10 py-3">
          <Server className="h-5 w-5 text-[#E50914]" />
          <span className="font-mono text-[10px] font-medium text-white">
            Spring Boot
          </span>
        </div>

        <div className="h-px w-4 bg-gradient-to-r from-[#E50914] to-white/60 sm:w-6" />

        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] py-3">
          <Activity className="h-5 w-5 text-white" />
          <span className="font-mono text-[10px] font-medium text-white">
            Kafka
          </span>
        </div>

        <div className="h-px w-4 bg-gradient-to-r from-white/60 to-[#E50914] sm:w-6" />

        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-lg border border-[#E50914]/35 bg-[#E50914]/10 py-3">
          <Database className="h-5 w-5 text-[#FF4D55]" />
          <span className="font-mono text-[10px] font-medium text-white">
            MongoDB
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#080808]/85 px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#B3B3B3]">
          <Zap className="h-3.5 w-3.5 text-[#E50914]" />
          <span>Redis Cache Layer</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-white/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
          <span>JUnit Verified</span>
        </div>
      </div>
    </div>
  </div>
);
