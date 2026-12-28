'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'

type Flash = { id: number; x: number; y: number }

/**
 * Bare-bulb pendant hanging from the top edge of the hero. Clicking the bulb
 * swings it on its braided cord and lights the room: the bulb glows and the
 * page swaps to its lamplight palette.
 */
export function HangingLamp() {
  const { dict } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const lit = theme === 'light'
  const label = lit ? dict.header.toNight : dict.header.toDay
  const [flash, setFlash] = useState<Flash | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const swingRef = useRef<SVGGElement>(null)

  const playSwing = useCallback(() => {
    const node = swingRef.current
    if (!node) return
    node.classList.remove('is-swinging')
    void node.getBoundingClientRect()
    node.classList.add('is-swinging')
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(playSwing, 700)
    return () => window.clearTimeout(timer)
  }, [playSwing])

  const handleToggle = () => {
    playSwing()
    if (!lit) {
      const rect = buttonRef.current?.getBoundingClientRect()
      setFlash({
        id: Date.now(),
        x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
        y: rect ? rect.top + rect.height * 0.78 : 180,
      })
    }
    toggleTheme()
  }

  return (
    <div
      id="hero-lamp"
      data-lit={lit}
      className="lamp pointer-events-none relative h-12 w-[51px] shrink-0 md:w-[58px]"
    >
      <div className="lamp-pendant absolute -top-3 left-1/2 w-[51px] -translate-x-1/2 md:-top-5 md:w-[58px]">
        <span aria-hidden="true" className="lamp-halo" />
        <span aria-hidden="true" className="lamp-beam" />

        <button
          ref={buttonRef}
          type="button"
          onClick={handleToggle}
          aria-label={label}
          aria-pressed={lit}
          title={label}
          className="lamp-button"
        >
          <svg
            viewBox="0 0 240 300"
            className="lamp-svg"
            role="presentation"
            focusable="false"
          >
            <defs>
              <pattern
                id="lamp-braid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(24)"
              >
                <rect width="10" height="10" fill="#c8b189" />
                <path
                  d="M0 0 L10 10 M10 0 L0 10"
                  stroke="#75603d"
                  strokeWidth="1.7"
                  fill="none"
                />
                <path d="M0 5 L10 5" stroke="#e9d9b8" strokeWidth="1.2" opacity="0.65" />
              </pattern>

              <linearGradient id="lamp-cord-shade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#070604" stopOpacity="0.66" />
                <stop offset="0.22" stopColor="#ffffff" stopOpacity="0.24" />
                <stop offset="0.5" stopColor="#1a1309" stopOpacity="0.16" />
                <stop offset="0.8" stopColor="#070604" stopOpacity="0.46" />
                <stop offset="1" stopColor="#070604" stopOpacity="0.7" />
              </linearGradient>

              <linearGradient id="lamp-brass" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#150f07" />
                <stop offset="0.1" stopColor="#6b5124" />
                <stop offset="0.27" stopColor="#e6cb90" />
                <stop offset="0.4" stopColor="#c2a263" />
                <stop offset="0.63" stopColor="#866a37" />
                <stop offset="0.85" stopColor="#3f2e14" />
                <stop offset="1" stopColor="#120c05" />
              </linearGradient>

              <linearGradient id="lamp-brass-dark" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#0d0904" />
                <stop offset="0.24" stopColor="#5f4a22" />
                <stop offset="0.42" stopColor="#9c7d44" />
                <stop offset="0.7" stopColor="#4a3818" />
                <stop offset="1" stopColor="#0c0803" />
              </linearGradient>

              <pattern id="lamp-knurl" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="1.5" height="4" fill="#050402" opacity="0.4" />
              </pattern>

              <linearGradient id="lamp-glass-off" x1="0.2" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#b9cbe4" stopOpacity="0.16" />
                <stop offset="0.45" stopColor="#8ea3c0" stopOpacity="0.07" />
                <stop offset="0.82" stopColor="#d9e5f6" stopOpacity="0.14" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0.26" />
              </linearGradient>

              <radialGradient id="lamp-core" cx="0.5" cy="0.68" r="0.62">
                <stop offset="0" stopColor="#fffdf4" stopOpacity="1" />
                <stop offset="0.22" stopColor="#fff0c2" stopOpacity="0.98" />
                <stop offset="0.48" stopColor="#ffd27a" stopOpacity="0.9" />
                <stop offset="0.72" stopColor="#f2a63f" stopOpacity="0.62" />
                <stop offset="0.9" stopColor="#d9862a" stopOpacity="0.3" />
                <stop offset="1" stopColor="#c4741f" stopOpacity="0.12" />
              </radialGradient>

              <radialGradient id="lamp-bloom" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ffefc6" stopOpacity="0.85" />
                <stop offset="0.32" stopColor="#ffcd7e" stopOpacity="0.42" />
                <stop offset="0.66" stopColor="#ffb854" stopOpacity="0.1" />
                <stop offset="1" stopColor="#ffb854" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="lamp-highlight" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="0.6" stopColor="#e7f1ff" stopOpacity="0.2" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="lamp-socket-bounce" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffd489" stopOpacity="0" />
                <stop offset="1" stopColor="#ffe0a4" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* ceiling rose, cord, holder and bulb all swing from the same ceiling point */}
            <g className="lamp-idle">
              <g ref={swingRef} className="lamp-swing">
                <path
                  d="M72 -8 H168 V3 C168 12 152 17 120 17 C88 17 72 12 72 3 Z"
                  fill="url(#lamp-brass-dark)"
                />
                <path
                  d="M74 6 C74 13 92 17 120 17 C148 17 166 13 166 6"
                  fill="none"
                  stroke="#000000"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                <rect x="115" y="10" width="10" height="78" fill="url(#lamp-braid)" />
                <rect x="115" y="10" width="10" height="78" fill="url(#lamp-cord-shade)" />

                <rect x="110.5" y="84" width="19" height="11" rx="3.5" fill="url(#lamp-brass)" />
                <rect x="102" y="94" width="36" height="42" rx="7" fill="url(#lamp-brass)" />
                <rect x="102" y="108" width="36" height="12" fill="url(#lamp-brass-dark)" />
                <rect x="102" y="108" width="36" height="12" fill="url(#lamp-knurl)" />
                <rect x="98.5" y="128" width="43" height="14" rx="5" fill="url(#lamp-brass)" />
                <rect
                  className="lamp-socket-light"
                  x="98.5"
                  y="128"
                  width="43"
                  height="14"
                  rx="5"
                  fill="url(#lamp-socket-bounce)"
                />

                <ellipse
                  className="lamp-bloom"
                  cx="120"
                  cy="222"
                  rx="126"
                  ry="126"
                  fill="url(#lamp-bloom)"
                />

                {/* glass bulb */}
                <path
                  className="lamp-glass"
                  d="M108 140 C108 158 96 168 87 188 C76 211 74 242 84 260 C92 274 104 280 120 280 C136 280 148 274 156 260 C166 242 164 211 153 188 C144 168 132 158 132 140 Z"
                  fill="url(#lamp-glass-off)"
                />
                <path
                  className="lamp-core"
                  d="M108 140 C108 158 96 168 87 188 C76 211 74 242 84 260 C92 274 104 280 120 280 C136 280 148 274 156 260 C166 242 164 211 153 188 C144 168 132 158 132 140 Z"
                  fill="url(#lamp-core)"
                />
                <path
                  className="lamp-rim"
                  d="M108 140 C108 158 96 168 87 188 C76 211 74 242 84 260 C92 274 104 280 120 280 C136 280 148 274 156 260 C166 242 164 211 153 188 C144 168 132 158 132 140"
                  strokeWidth="2.2"
                />

                {/* glass thickness at the crown of the bulb */}
                <path
                  d="M85 259 C93 273 105 280 120 280 C135 280 147 273 155 259 C147 271 135 277 120 277 C105 277 93 271 85 259 Z"
                  fill="#ffffff"
                  fillOpacity="0.32"
                />

                {/* inner stem, lead wires and filament */}
                <path
                  d="M112 140 H128 L125 196 H115 Z"
                  fill="#cfdcf0"
                  fillOpacity="0.14"
                />
                <path
                  d="M117 194 L108 236 M123 194 L132 236"
                  fill="none"
                  stroke="#8d8170"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  className="lamp-filament"
                  d="M108 234 V246 C108 258 114 265 120 265 C126 265 132 258 132 246 V234"
                />

                {/* specular highlights */}
                <ellipse
                  cx="99"
                  cy="203"
                  rx="9"
                  ry="25"
                  transform="rotate(21 99 203)"
                  fill="url(#lamp-highlight)"
                />
                <ellipse
                  cx="150"
                  cy="216"
                  rx="4.5"
                  ry="15"
                  transform="rotate(-16 150 216)"
                  fill="#ffffff"
                  fillOpacity="0.3"
                />
              </g>
            </g>
          </svg>
        </button>
      </div>

      {flash && (
        <span
          key={flash.id}
          aria-hidden="true"
          className="lamp-flash"
          style={{ '--lamp-x': `${flash.x}px`, '--lamp-y': `${flash.y}px` } as CSSProperties}
          onAnimationEnd={() => setFlash(null)}
        />
      )}
    </div>
  )
}

/**
 * Compact lamp switch for the header, revealed once the pendant scrolls away.
 */
export function LampSwitch() {
  const { dict } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const lit = theme === 'light'
  const label = lit ? dict.header.toNight : dict.header.toDay

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={lit}
      title={label}
      className={cn(
        'grid size-12 place-items-center rounded-full border border-border bg-surface/70 text-foreground backdrop-blur-xl transition-colors hover:border-aqua/50 hover:text-aqua',
        'shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)]',
        lit ? 'text-aqua' : 'text-foreground',
      )}
    >
      <Lightbulb className="size-4" aria-hidden="true" />
    </button>
  )
}
