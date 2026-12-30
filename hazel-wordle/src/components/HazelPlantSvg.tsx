import React from 'react';

export interface HazelPlantSvgProps {
  stageIndex: number;
  stageProgress?: number;
  /** Growth step inside the stage, 1-based (3 steps per stage). */
  stageStep?: number;
  className?: string;
  idPrefix?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Flat emerald palette — matches app accent (emerald-600 grove button). */
const GREEN_LIGHT = '#34d399';
const GREEN_MID = '#059669';
const GREEN_DARK = '#047857';
const TRUNK = '#6b4423';
const TRUNK_DARK = '#4a2f18';

const SOIL_Y = 118;

function scaleFromSoil(fraction: number, p: number, soilY = SOIL_Y) {
  const s = 1 + fraction * p;
  return `translate(70 ${soilY}) scale(1 ${s}) translate(-70 -${soilY})`;
}

/** Brown soil disk — plant always grows from the center of the top face. */
function SoilMound() {
  return (
    <g>
      <ellipse cx="70" cy={SOIL_Y + 7} rx="38" ry="7" fill="#022c22" opacity="0.35" />
      <ellipse cx="70" cy={SOIL_Y + 3.5} rx="33" ry="7" fill="#451a03" />
      {/* Top face — geometric center is where the stem sits */}
      <ellipse cx="70" cy={SOIL_Y} rx="30" ry="5.5" fill="#78350f" />
      <ellipse cx="70" cy={SOIL_Y - 0.8} rx="20" ry="3.2" fill="#92400e" opacity="0.9" />
    </g>
  );
}

/** Classic acorn on soil — cap, body, optional tiny leaf. Centered on soil. */
function ClassicAcorn({
  leafScale = 1,
  showLeaf = true,
}: {
  leafScale?: number;
  showLeaf?: boolean;
}) {
  return (
    <g transform={`translate(0 ${SOIL_Y - 120})`}>
      <path d="M56,98 Q70,90 84,98 Q84,105 70,105 Q56,105 56,98 Z" fill="#78350f" />
      <path
        d="M58,103 C58,118 64,121 70,123 C76,121 82,118 82,103 Z"
        fill="#b45309"
        stroke="#92400e"
        strokeWidth="1"
      />
      {showLeaf && (
        <g className="hazel-leaf-sway hazel-sway-c" style={{ transformOrigin: '70px 87px' }}>
          <path
            d="M70,92 Q66,86 64,83 Q70,86 70,92 Z"
            fill={GREEN_MID}
            transform={`translate(70 87) scale(${leafScale}) translate(-70 -87)`}
          />
        </g>
      )}
    </g>
  );
}

/** Stage-1 sprout — stem + two leaves, growing from the acorn top. */
function ClassicSprout({ p, lift = 0 }: { p: number; lift?: number }) {
  const dy = SOIL_Y - 120;
  const stemTop = 82 - p * 6 - lift + dy;
  return (
    <g>
      <path
        d={`M70,${105 + dy} Q69,${96 + dy} 70,${stemTop}`}
        stroke={GREEN_DARK}
        strokeWidth={3 + p}
        strokeLinecap="round"
        fill="none"
      />
      <g className="hazel-leaf-sway hazel-sway-a" style={{ transformOrigin: `62px ${stemTop}px` }}>
        <path
          d={`M70,${stemTop + 8} C56,${stemTop + 2} 50,${stemTop - 6} 54,${stemTop - 12} C64,${stemTop - 11} 68,${stemTop} 70,${stemTop + 8} Z`}
          fill={GREEN_MID}
        />
      </g>
      <g className="hazel-leaf-sway hazel-sway-b" style={{ transformOrigin: `78px ${stemTop}px` }}>
        <path
          d={`M70,${stemTop + 4} C84,${stemTop - 2} 90,${stemTop - 10} 86,${stemTop - 16} C76,${stemTop - 15} 72,${stemTop - 4} 70,${stemTop + 4} Z`}
          fill={GREEN_LIGHT}
        />
      </g>
    </g>
  );
}

/** Soft teardrop hazel leaf — no midrib (avoids the split-leaf look). */
function Leaf({
  cx,
  cy,
  size = 10,
  rotate = 0,
  tone = 'mid',
  sway = 'a',
}: {
  cx: number;
  cy: number;
  size?: number;
  rotate?: number;
  tone?: 'light' | 'mid' | 'dark';
  /** Stagger variant for the idle breeze. */
  sway?: 'a' | 'b' | 'c';
}) {
  const fill = tone === 'light' ? GREEN_LIGHT : tone === 'dark' ? GREEN_DARK : GREEN_MID;
  const w = size;
  const h = size * 1.35;
  return (
    <g className={`hazel-leaf-sway hazel-sway-${sway}`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <path
        transform={`translate(${cx} ${cy}) rotate(${rotate})`}
        d={`M0,${-h * 0.5}
         C ${-w * 0.55},${-h * 0.15} ${-w * 0.5},${h * 0.3} 0,${h * 0.48}
         C ${w * 0.5},${h * 0.3} ${w * 0.55},${-h * 0.15} 0,${-h * 0.5} Z`}
        fill={fill}
      />
    </g>
  );
}

/** Mini hazelnut matching the brand favicon (tilted brown + cream base). */
function HazelNut({
  cx,
  cy,
  scale = 1,
  rotate = -28,
}: {
  cx: number;
  cy: number;
  scale?: number;
  rotate?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0,-5.2 C-2.6,-4.8 -4.1,-2.2 -3.9,0.6 C-3.7,2.8 -2,4.2 0,4.4 C2,4.2 3.7,2.8 3.9,0.6 C4.1,-2.2 2.6,-4.8 0,-5.2 Z"
        fill="#8b4518"
      />
      <path
        d="M0,-5.2 C-2.6,-4.8 -4.1,-2.2 -3.9,0.6 C-3.7,2.8 -2,4.2 0,4.4 C2,4.2 3.7,2.8 3.9,0.6 C4.1,-2.2 2.6,-4.8 0,-5.2 Z"
        fill="#c06a2e"
        opacity="0.35"
      />
      <path
        d="M-2.8,2.2 C-1.6,3.6 0.4,4.4 2.2,3.9 C3.4,3.5 3.8,2.8 3.4,3.8 C2.8,5.2 0.8,5.8 -1,5.4 C-2.6,5 -3.2,3.4 -2.8,2.2 Z"
        fill="#e8d5b0"
      />
    </g>
  );
}

/** Compact leaf cluster — denser, less spiky. */
function Canopy({
  cx,
  cy,
  scale = 1,
  sway = 'a',
}: {
  cx: number;
  cy: number;
  scale?: number;
  sway?: 'a' | 'b' | 'c';
}) {
  return (
    <g
      className={`hazel-canopy-sway hazel-sway-${sway}`}
      style={{ transformOrigin: `${cx}px ${cy + 4}px` }}
    >
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        <Leaf cx={-8} cy={4} size={8} rotate={-38} tone="dark" sway="b" />
        <Leaf cx={8} cy={3} size={8} rotate={38} tone="light" sway="c" />
        <Leaf cx={-3} cy={-4} size={9} rotate={-10} tone="mid" sway="a" />
        <Leaf cx={4} cy={-5} size={8} rotate={14} tone="light" sway="b" />
      </g>
    </g>
  );
}

/** Soft hanging catkin — nestled under leaves, not a candle on top. */
function Catkin({ cx, cy, rotate = 0 }: { cx: number; cy: number; rotate?: number }) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx="2.2"
      ry="4.5"
      fill="#c9a227"
      opacity="0.9"
      transform={`rotate(${rotate} ${cx} ${cy})`}
    />
  );
}

export const HazelPlantSvg: React.FC<HazelPlantSvgProps> = ({
  stageIndex,
  stageProgress = 0,
  stageStep = 1,
  className = 'w-full h-full',
  idPrefix = 'hp',
}) => {
  const p = clamp(stageProgress, 0, 1);
  const soilY = SOIL_Y;
  const leafScale = 0.85 + p * 0.35;

  /** 0, 1 or 2 — each step adds height plus an extra leaf, flower or nut. */
  const step = clamp(Math.round(stageStep), 1, 3) - 1;
  /** Extra trunk height contributed by the completed steps. */
  const lift = step * 5;

  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden>
      {/* Unused prefix kept so multiple instances stay unique if we reintroduce defs later */}
      <defs>
        <clipPath id={`${idPrefix}-frame`}>
          <rect width="140" height="140" />
        </clipPath>
        <style>{`
          @keyframes hazel-leaf-breeze {
            0%, 100% { transform: rotate(-1.6deg); }
            50% { transform: rotate(1.8deg); }
          }
          @keyframes hazel-canopy-breeze {
            0%, 100% { transform: rotate(-0.9deg); }
            50% { transform: rotate(1.1deg); }
          }
          .hazel-leaf-sway,
          .hazel-canopy-sway {
            transform-box: fill-box;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
          }
          .hazel-leaf-sway {
            animation-name: hazel-leaf-breeze;
            animation-duration: 10s;
          }
          .hazel-canopy-sway {
            animation-name: hazel-canopy-breeze;
            animation-duration: 14s;
          }
          .hazel-sway-a { animation-delay: 0s; }
          .hazel-sway-b { animation-delay: -3.5s; animation-duration: 12s; }
          .hazel-sway-c { animation-delay: -7s; animation-duration: 15s; }
          @media (prefers-reduced-motion: reduce) {
            .hazel-leaf-sway,
            .hazel-canopy-sway {
              animation: none !important;
            }
          }
        `}</style>
      </defs>

      {/* ── STAGE 0: Classic acorn + tiny leaf ── */}
      {stageIndex === 0 && (
        <g transform={scaleFromSoil(0.06, p, soilY)}>
          <SoilMound />
          <ClassicAcorn leafScale={leafScale + step * 0.25} showLeaf={step > 0} />
        </g>
      )}

      {/* ── STAGE 1: Sprout behind acorn ── */}
      {stageIndex === 1 && (
        <g transform={scaleFromSoil(0.1, p, soilY)}>
          <SoilMound />
          <ClassicSprout p={p} lift={lift} />
          {step >= 2 && <Leaf cx={70} cy={soilY - 30 - lift} size={7} rotate={0} tone="light" />}
          <ClassicAcorn showLeaf={false} />
        </g>
      )}

      {stageIndex >= 2 && <SoilMound />}

      {/* ── STAGE 2: Seedling — stem + leaves that stay attached as it grows ── */}
      {stageIndex === 2 && (() => {
        const stemTop = soilY - 34 - p * 6 - lift;
        const midY = soilY - 20 - p * 2 - lift * 0.35;
        /** Leaf reach grows with each step instead of spawning floating blobs. */
        const reach = 14 + p * 2 + step * 3;
        return (
          <g transform={scaleFromSoil(0.12, p, soilY)}>
            <path
              d={`M70,${soilY} Q70,${(soilY + stemTop) / 2} 70,${stemTop}`}
              stroke={GREEN_DARK}
              strokeWidth={3.5 + p * 0.4 + step * 0.2}
              strokeLinecap="round"
              fill="none"
            />
            {/* Mid pair — attached at the stem node */}
            <path
              d={`M70,${midY}
                 C${70 - reach},${midY - 6} ${70 - reach - 6},${midY - 16} ${70 - reach + 2},${midY - 24}
                 C${70 - reach + 10},${midY - 22} ${70 - 4},${midY - 10} 70,${midY} Z`}
              fill={GREEN_MID}
            />
            <path
              d={`M70,${midY - 3}
                 C${70 + reach},${midY - 9} ${70 + reach + 6},${midY - 19} ${70 + reach - 2},${midY - 27}
                 C${70 + reach - 10},${midY - 25} ${70 + 4},${midY - 13} 70,${midY - 3} Z`}
              fill={GREEN_LIGHT}
            />
            {/* Apex leaf — sits on the stem tip */}
            <path
              d={`M70,${stemTop}
                 C${70 - 8 - step},${stemTop - 12 - step} ${70 - 4},${stemTop - 22 - step * 2} 70,${stemTop - 26 - step * 2}
                 C${70 + 4},${stemTop - 22 - step * 2} ${70 + 8 + step},${stemTop - 12 - step} 70,${stemTop} Z`}
              fill={GREEN_MID}
            />
            {/* Step 2+: one more pair, still rooted on the stem just below the tip */}
            {step >= 1 && (
              <>
                <path
                  d={`M70,${stemTop + 10}
                     C${70 - reach + 2},${stemTop + 4} ${70 - reach - 2},${stemTop - 6} ${70 - reach + 6},${stemTop - 14}
                     C${70 - reach + 12},${stemTop - 12} ${70 - 3},${stemTop + 2} 70,${stemTop + 10} Z`}
                  fill={GREEN_DARK}
                />
                <path
                  d={`M70,${stemTop + 8}
                     C${70 + reach - 2},${stemTop + 2} ${70 + reach + 2},${stemTop - 8} ${70 + reach - 6},${stemTop - 16}
                     C${70 + reach - 12},${stemTop - 14} ${70 + 3},${stemTop} 70,${stemTop + 8} Z`}
                  fill={GREEN_LIGHT}
                />
              </>
            )}
            {/* Step 3: a lower pair that fills out the base of the seedling */}
            {step >= 2 && (
              <>
                <path
                  d={`M70,${soilY - 12}
                     C${70 - reach + 4},${soilY - 16} ${70 - reach},${soilY - 24} ${70 - reach + 8},${soilY - 30}
                     C${70 - reach + 14},${soilY - 28} ${70 - 3},${soilY - 18} 70,${soilY - 12} Z`}
                  fill={GREEN_DARK}
                />
                <path
                  d={`M70,${soilY - 14}
                     C${70 + reach - 4},${soilY - 18} ${70 + reach},${soilY - 26} ${70 + reach - 8},${soilY - 32}
                     C${70 + reach - 14},${soilY - 30} ${70 + 3},${soilY - 20} 70,${soilY - 14} Z`}
                  fill={GREEN_MID}
                />
              </>
            )}
          </g>
        );
      })()}

      {/* ── STAGE 3: Growing ── */}
      {stageIndex === 3 && (
        <g transform={scaleFromSoil(0.1, p, soilY)}>
          <path
            d={`M70,${soilY} Q70,${soilY - 26} 70,${soilY - 42 - p * 4 - lift}`}
            stroke={TRUNK}
            strokeWidth={3.6 + p * 0.4}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 22} Q56,${soilY - 30} 50,${soilY - 36}`}
            stroke={TRUNK}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 26} Q84,${soilY - 34} 90,${soilY - 40}`}
            stroke={TRUNK}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <Canopy cx={50} cy={soilY - 38} scale={0.78 + p * 0.06 + step * 0.05} sway="a" />
          <Canopy cx={90} cy={soilY - 42} scale={0.78 + p * 0.06 + step * 0.05} sway="b" />
          <Canopy cx={70} cy={soilY - 48 - p * 3 - lift} scale={0.95 + p * 0.06 + step * 0.05} sway="c" />
          {/* Each growth step bushes the plant out further */}
          {step >= 1 && <Canopy cx={60} cy={soilY - 52 - lift} scale={0.62} sway="b" />}
          {step >= 2 && <Canopy cx={80} cy={soilY - 55 - lift} scale={0.62} sway="a" />}
        </g>
      )}

      {/* ── STAGE 4: In bloom ── */}
      {stageIndex === 4 && (
        <g transform={scaleFromSoil(0.08, p, soilY)}>
          <path
            d={`M70,${soilY} Q70,${soilY - 28} 70,${soilY - 44 - p * 3 - lift}`}
            stroke={TRUNK}
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 24} Q56,${soilY - 32} 48,${soilY - 38}`}
            stroke={TRUNK}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 28} Q84,${soilY - 36} 92,${soilY - 42}`}
            stroke={TRUNK}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <Canopy cx={48} cy={soilY - 40} scale={0.85} sway="a" />
          <Canopy cx={92} cy={soilY - 44} scale={0.85} sway="c" />
          <Canopy cx={70} cy={soilY - 50 - p * 2 - lift} scale={1} sway="b" />
          {/* Hanging catkins under the canopy — each growth step opens more */}
          <Catkin cx={52} cy={soilY - 32} rotate={-12} />
          <Catkin cx={88} cy={soilY - 36} rotate={12} />
          <Catkin cx={70} cy={soilY - 40 - p - lift} rotate={4} />
          {step >= 1 && (
            <>
              <Catkin cx={60} cy={soilY - 28} rotate={-6} />
              <Catkin cx={80} cy={soilY - 30} rotate={8} />
            </>
          )}
          {step >= 2 && (
            <>
              <Catkin cx={44} cy={soilY - 34} rotate={-18} />
              <Catkin cx={96} cy={soilY - 38} rotate={18} />
            </>
          )}
        </g>
      )}

      {/* ── STAGE 5: Fruiting ── */}
      {stageIndex === 5 && (
        <g transform={scaleFromSoil(0.08, p, soilY)}>
          <path
            d={`M70,${soilY} Q70,${soilY - 30} 70,${soilY - 46 - p * 2 - lift}`}
            stroke={TRUNK}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 26} Q54,${soilY - 34} 46,${soilY - 40}`}
            stroke={TRUNK_DARK}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 30} Q86,${soilY - 38} 94,${soilY - 44}`}
            stroke={TRUNK_DARK}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <Canopy cx={46} cy={soilY - 42} scale={0.88} sway="b" />
          <Canopy cx={94} cy={soilY - 46} scale={0.88} sway="a" />
          <Canopy cx={70} cy={soilY - 52 - p * 2 - lift} scale={1} sway="c" />
          <HazelNut cx={52} cy={soilY - 36} scale={0.85} rotate={-34} />
          <HazelNut cx={88} cy={soilY - 40} scale={0.85} rotate={22} />
          <HazelNut cx={70} cy={soilY - 48 - p - lift} scale={0.9} rotate={-12} />
          {/* Each growth step swells another nut */}
          {step >= 1 && <HazelNut cx={62} cy={soilY - 30} scale={0.8} rotate={-20} />}
          {step >= 2 && <HazelNut cx={80} cy={soilY - 32} scale={0.8} rotate={18} />}
        </g>
      )}

      {/* ── STAGE 6+: Harvest ── */}
      {stageIndex >= 6 && (
        <g transform={scaleFromSoil(0.06 + p * 0.04, p, soilY)}>
          <path
            d={`M70,${soilY} Q70,${soilY - 32} 70,${soilY - 50 - p * 3 - lift}`}
            stroke={TRUNK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M69,${soilY - 24} Q50,${soilY - 34} 40,${soilY - 42}`}
            stroke={TRUNK_DARK}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M71,${soilY - 28} Q90,${soilY - 38} 100,${soilY - 46}`}
            stroke={TRUNK_DARK}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 36} Q60,${soilY - 44} 56,${soilY - 50}`}
            stroke={TRUNK}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M70,${soilY - 38} Q80,${soilY - 46} 84,${soilY - 52}`}
            stroke={TRUNK}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          <Canopy cx={40} cy={soilY - 44} scale={0.9} sway="a" />
          <Canopy cx={100} cy={soilY - 48} scale={0.9} sway="c" />
          <Canopy cx={56} cy={soilY - 52} scale={0.78} sway="b" />
          <Canopy cx={84} cy={soilY - 54} scale={0.78} sway="a" />
          <Canopy cx={70} cy={soilY - 56 - p * 2 - lift} scale={1.05} sway="c" />

          <HazelNut cx={44} cy={soilY - 38} scale={0.88} rotate={-40} />
          <HazelNut cx={96} cy={soilY - 42} scale={0.88} rotate={28} />
          <HazelNut cx={58} cy={soilY - 48} scale={0.82} rotate={-18} />
          <HazelNut cx={82} cy={soilY - 50} scale={0.82} rotate={16} />
          <HazelNut cx={70} cy={soilY - 58 - p * 2 - lift} scale={0.95} rotate={-8} />
          {/* Each growth step ripens another nut on the mature hazel */}
          {step >= 1 && <HazelNut cx={50} cy={soilY - 30} scale={0.85} rotate={-26} />}
          {step >= 2 && <HazelNut cx={90} cy={soilY - 32} scale={0.85} rotate={24} />}
        </g>
      )}
    </svg>
  );
};
