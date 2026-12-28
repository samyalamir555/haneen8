'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

/**
 * Poster-style wordmark lockup: a condensed PORT row whose T bar stretches
 * across the composition, FOLIO tucked under it, names and year in ice blue.
 * Drawn in user units (1000 wide) so it scales as one fixed graphic, and
 * driven by the pointer: the stage tilts in 3D while the extrusion depth,
 * accents and light overlays follow the cursor.
 */
const EXTRUDE_STEPS = [
  { dx: 4.8, dy: 4.8, fill: '#3a1c86' },
  { dx: 3.6, dy: 3.6, fill: '#47229b' },
  { dx: 2.4, dy: 2.4, fill: '#5429b0' },
  { dx: 1.2, dy: 1.2, fill: '#6131c5' },
]

// Pointer travel outside the artwork (in half-widths) before the lockup eases back to rest.
const POINTER_REACH = 1.35

const lockupDelay = (ms: number) => ({ '--lockup-delay': `${ms}ms` }) as CSSProperties

type HeroLockupProps = {
  lines: [string, string]
  rtl?: boolean
}

export function HeroLockup({ lines, rtl = false }: HeroLockupProps) {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const extrusions = Array.from(stage.querySelectorAll<SVGUseElement>('[data-extrude]'))
    const drifts = Array.from(stage.querySelectorAll<SVGGElement>('[data-drift]'))

    const rest = { x: 0, y: 0, gx: 50, gy: 50, glow: 0 }
    const target = { ...rest }
    const current = { ...rest }
    let frame = 0

    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

    const render = () => {
      frame = 0
      let settled = true

      for (const key of ['x', 'y', 'gx', 'gy', 'glow'] as const) {
        const gap = target[key] - current[key]
        if (Math.abs(gap) > 0.0006) {
          current[key] += gap * 0.11
          settled = false
        } else {
          current[key] = target[key]
        }
      }

      stage.style.setProperty('--lk-px', current.x.toFixed(4))
      stage.style.setProperty('--lk-py', current.y.toFixed(4))
      stage.style.setProperty('--lk-gx', `${current.gx.toFixed(2)}%`)
      stage.style.setProperty('--lk-gy', `${current.gy.toFixed(2)}%`)
      stage.style.setProperty('--lk-glow', current.glow.toFixed(3))

      const push = 1 + current.glow * 0.18

      for (const node of extrusions) {
        const step = Number(node.dataset.extrude)
        const dx = step * (1 + current.x * 0.95) * push
        const dy = step * (1 + current.y * 0.95) * push
        node.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`)
      }

      for (const node of drifts) {
        const drift = Number(node.dataset.drift)
        node.setAttribute(
          'transform',
          `translate(${(-current.x * drift).toFixed(2)} ${(-current.y * drift).toFixed(2)})`,
        )
      }

      if (!settled) frame = requestAnimationFrame(render)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const rect = stage.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const halfWidth = rect.width / 2
      const halfHeight = rect.height / 2
      const x = (event.clientX - (rect.left + halfWidth)) / halfWidth
      const y = (event.clientY - (rect.top + halfHeight)) / halfHeight

      if (Math.abs(x) > POINTER_REACH || Math.abs(y) > POINTER_REACH) {
        target.x = 0
        target.y = 0
        target.glow = 0
      } else {
        target.x = clamp(x, -1, 1)
        target.y = clamp(y, -1, 1)
        target.gx = clamp((event.clientX - rect.left) / rect.width, 0, 1) * 100
        target.gy = clamp((event.clientY - rect.top) / rect.height, 0, 1) * 100
        target.glow = 1
      }
      schedule()
    }

    const handleRest = () => {
      target.x = 0
      target.y = 0
      target.glow = 0
      schedule()
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('blur', handleRest)
    document.documentElement.addEventListener('pointerleave', handleRest)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('blur', handleRest)
      document.documentElement.removeEventListener('pointerleave', handleRest)
    }
  }, [])

  return (
    <div ref={stageRef} className="lockup-stage" aria-hidden="true">
      <svg
        viewBox="0 0 1000 414"
        className="relative z-10 block h-auto w-full overflow-visible"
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
                data-extrude={step.dx}
                transform={`translate(${step.dx} ${step.dy})`}
              />
            ))}
            <use href="#lockup-letters" fill="url(#lockup-violet)" />
          </g>
        </g>

        <g fill="url(#lockup-pearl)" className="lockup-pearl drop-shadow-[0_0_14px_rgba(201,168,255,0.35)]">
          <g data-drift="13">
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
          </g>
          <g data-drift="19">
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
        </g>

        <g fill="#f5f0ff" className="lockup-caps drop-shadow-[0_0_9px_rgba(201,168,255,0.3)]">
          <g data-drift="9">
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
          </g>
          <g data-drift="9">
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
        </g>

        <g fill="#e8d9ff" className="lockup-year drop-shadow-[0_0_10px_rgba(201,168,255,0.32)]">
          <g data-drift="22">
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
        </g>
      </svg>
    </div>
  )
}
