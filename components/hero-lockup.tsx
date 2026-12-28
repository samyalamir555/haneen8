/**
 * Poster-style wordmark lockup: a condensed PORT row whose T bar stretches
 * across the composition, FOLIO tucked under it, names and year in ice blue.
 * Drawn in user units (1000 wide) so it scales as one fixed graphic.
 */
const EXTRUDE_STEPS = [
  { dx: 4.8, dy: 4.8, fill: '#3a1c86' },
  { dx: 3.6, dy: 3.6, fill: '#47229b' },
  { dx: 2.4, dy: 2.4, fill: '#5429b0' },
  { dx: 1.2, dy: 1.2, fill: '#6131c5' },
]

import type { CSSProperties } from 'react'

const lockupDelay = (ms: number) => ({ '--lockup-delay': `${ms}ms` }) as CSSProperties

export function HeroLockup({ lines, rtl = false }: { lines: [string, string]; rtl?: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 414"
      className="block h-auto w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="lockup-violet"
          gradientUnits="userSpaceOnUse"
          x1="180"
          y1="70"
          x2="260"
          y2="415"
        >
          <stop offset="0" stopColor="#cbb0ff" className="lockup-violet-top" />
          <stop offset="0.45" stopColor="#a480ff" className="lockup-violet-mid" />
          <stop offset="1" stopColor="#7d47f5" className="lockup-violet-end" />
        </linearGradient>
        <linearGradient
          id="lockup-blue"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="20"
          x2="0"
          y2="400"
        >
          <stop offset="0" stopColor="#bdd8fe" />
          <stop offset="0.5" stopColor="#9bc4f7" />
          <stop offset="1" stopColor="#7fb3f2" />
        </linearGradient>
        <linearGradient id="lockup-pearl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#f5eeff" />
          <stop offset="1" stopColor="#e8d9ff" />
        </linearGradient>
        <g id="lockup-letters" className="font-display">
          <text x="0" y="280" fontSize="228" letterSpacing="10.3">
            POR
          </text>
          <text x="435" y="398" fontSize="202" letterSpacing="8">
            FOLIO
          </text>
          <rect x="358.5" y="84" width="521.5" height="38" />
          <rect x="384" y="84" width="38" height="196" />
        </g>
      </defs>

      <g className="drop-shadow-[0_0_34px_rgba(160,120,255,0.26)]">
        <g className="lockup-in" data-lockup="up" style={lockupDelay(160)}>
          {EXTRUDE_STEPS.map((step) => (
            <use
              key={step.dx}
              href="#lockup-letters"
              fill={step.fill}
              transform={`translate(${step.dx} ${step.dy})`}
            />
          ))}
          <use href="#lockup-letters" fill="url(#lockup-violet)" />
        </g>
      </g>

      <g
        fill="url(#lockup-pearl)"
        className="lockup-pearl drop-shadow-[0_0_14px_rgba(201,168,255,0.35)]"
      >
        <g className="lockup-in" data-lockup="right" style={lockupDelay(860)}>
          <text
            className="font-sans"
            x="619"
            y="82"
            fontSize="76"
            fontWeight="900"
            textAnchor="middle"
            textLength="521.5"
            lengthAdjust="spacingAndGlyphs"
            lang="ar"
          >
            حَـنِـيـنْ الشّـربِـيـنِـي
          </text>
        </g>
        <g className="lockup-in" data-lockup="left" style={lockupDelay(1280)}>
          <text
            className="font-sans"
            x="650"
            y="156"
            fontSize="34"
            fontWeight="800"
            letterSpacing="2.2"
            textAnchor="middle"
          >
            Haneen El-Sherbeny
          </text>
        </g>
      </g>

      <g fill="#f5f0ff" className="lockup-caps drop-shadow-[0_0_9px_rgba(201,168,255,0.3)]">
        <g className="lockup-in" data-lockup="up" style={lockupDelay(1700)}>
          <text
            className="font-sans"
            x="0"
            y="322"
            fontSize="29"
            fontWeight="800"
            letterSpacing={rtl ? 0 : 1.6}
          >
            {lines[0]}
          </text>
        </g>
        <g className="lockup-in" data-lockup="up" style={lockupDelay(2100)}>
          <text
            className="font-sans"
            x={rtl ? 0 : 50}
            y={rtl ? 362 : 350}
            fontSize="29"
            fontWeight="800"
            letterSpacing={rtl ? 0 : 1.6}
          >
            {lines[1]}
          </text>
        </g>
      </g>

      <g fill="#e8d9ff" className="lockup-year drop-shadow-[0_0_10px_rgba(201,168,255,0.32)]">
        <g className="lockup-in" data-lockup="right" style={lockupDelay(2500)}>
          <text
            className="font-sans"
            x="1000"
            y="300"
            fontSize="78"
            fontWeight="900"
            textAnchor="end"
          >
            20
          </text>
          <text
            className="font-sans"
            x="1000"
            y="367"
            fontSize="78"
            fontWeight="900"
            textAnchor="end"
          >
            26
          </text>
        </g>
      </g>
    </svg>
  )
}
