import React from 'react';

function TreeDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-trunk`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#92400e" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
      <linearGradient id={`${prefix}-leaf1`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id={`${prefix}-leaf2`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6ee7b7" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <linearGradient id={`${prefix}-soil`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>
  );
}

function Soil({ cx, cy, rx = 36 }: { cx: number; cy: number; rx?: number }) {
  return (
    <>
      <ellipse cx={cx} cy={cy + 2} rx={rx + 8} ry="9" fill="#064e3b" opacity="0.6" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry="6"
        fill="#0f172a"
        stroke="#10b981"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
    </>
  );
}

/** Seedling — three teardrop leaves, thin trunk (matches grove stage 2) */
function SeedlingTree({
  prefix,
  x,
  y,
  scale = 1,
}: {
  prefix: string;
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Soil cx={70} cy={120} />
      <path d="M70,118 Q69,90 70,68" stroke={`url(#${prefix}-trunk)`} strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M70,88 C50,76 42,62 48,56 C60,58 66,74 70,88 Z" fill={`url(#${prefix}-leaf1)`} stroke="#059669" strokeWidth="0.8" />
      <path d="M70,80 C90,68 98,54 92,48 C80,50 74,66 70,80 Z" fill={`url(#${prefix}-leaf2)`} stroke="#059669" strokeWidth="0.8" />
      <path d="M70,68 C60,50 64,36 70,32 C76,36 80,50 70,68 Z" fill={`url(#${prefix}-leaf1)`} />
    </g>
  );
}

/** Geometric tree — overlapping circles (matches grove sapling / screenshot) */
function CanopyTree({
  prefix,
  x,
  y,
  scale = 1,
}: {
  prefix: string;
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Soil cx={70} cy={120} rx={40} />
      <path d="M70,118 Q68,85 70,55" stroke={`url(#${prefix}-trunk)`} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M70,90 Q52,80 44,70" stroke={`url(#${prefix}-trunk)`} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M70,75 Q88,65 96,55" stroke={`url(#${prefix}-trunk)`} strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="68" r="16" fill={`url(#${prefix}-leaf1)`} opacity="0.9" />
      <circle cx="98" cy="52" r="18" fill={`url(#${prefix}-leaf2)`} opacity="0.9" />
      <circle cx="70" cy="45" r="22" fill={`url(#${prefix}-leaf1)`} />
    </g>
  );
}

function Sprout({
  prefix,
  x,
  y,
  scale = 1,
}: {
  prefix: string;
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Soil cx={70} cy={120} rx={28} />
      <path d="M70,118 Q69,96 70,82" stroke={`url(#${prefix}-leaf1)`} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M70,86 C56,80 50,70 54,64 C64,65 68,76 70,86 Z" fill={`url(#${prefix}-leaf1)`} stroke="#059669" strokeWidth="0.8" />
      <path d="M70,82 C84,76 90,66 86,60 C76,61 72,72 70,82 Z" fill={`url(#${prefix}-leaf2)`} stroke="#059669" strokeWidth="0.8" />
    </g>
  );
}

function WordTile({
  letter,
  x,
  y,
  solved,
}: {
  letter: string;
  x: number;
  y: number;
  solved?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="26"
        height="28"
        rx="6"
        fill={solved ? '#059669' : '#1e293b'}
        stroke={solved ? '#34d399' : '#334155'}
        strokeWidth="1.25"
      />
      <text
        x="13"
        y="19"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill={solved ? '#ecfdf5' : '#94a3b8'}
        style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}
      >
        {letter}
      </text>
    </g>
  );
}

const panelBg = '#0b1220';

/** Chapter 1 — a lone seedling on the dark grove canvas */
export const StoryPanelWorld: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 320 176" className={className} aria-hidden>
    <TreeDefs prefix="sw" />
    <rect width="320" height="176" fill={panelBg} />
    <circle cx="160" cy="88" r="70" fill="#10b981" opacity="0.06" />
    <g transform="translate(90 8)">
      <SeedlingTree prefix="sw" x={0} y={0} scale={1.15} />
    </g>
  </svg>
);

/** Chapter 2 — solved tiles nourish a sprout */
export const StoryPanelPlant: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 320 176" className={className} aria-hidden>
    <TreeDefs prefix="sp" />
    <rect width="320" height="176" fill={panelBg} />
    {(['P', 'L', 'A', 'N', 'T'] as const).map((letter, i) => (
      <WordTile key={letter} letter={letter} x={86 + i * 30} y={18} solved={i < 4} />
    ))}
    <g transform="translate(90 16)">
      <Sprout prefix="sp" x={0} y={0} scale={1.12} />
    </g>
  </svg>
);

/** Welcome — PLANT tiles over the three-stage grove */
export const StoryPanelWelcome: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 360 220" className={className} aria-hidden>
    <TreeDefs prefix="swel" />
    <rect width="360" height="220" fill={panelBg} />
    <circle cx="180" cy="150" r="90" fill="#10b981" opacity="0.06" />

    {(['P', 'L', 'A', 'N', 'T'] as const).map((letter, i) => (
      <WordTile key={letter} letter={letter} x={105 + i * 32} y={14} solved={i < 4} />
    ))}

    <g transform="translate(8 72) scale(0.78)">
      <Sprout prefix="swel" x={0} y={0} />
    </g>
    <g transform="translate(110 48) scale(1.05)">
      <CanopyTree prefix="swel" x={0} y={0} />
    </g>
    <g transform="translate(228 76) scale(0.76)">
      <SeedlingTree prefix="swel" x={0} y={0} />
    </g>
  </svg>
);

