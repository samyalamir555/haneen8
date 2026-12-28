'use client'

import { ExtrudeText } from '@/components/extrude-text'
import { useI18n } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { ToolkitShapes } from '@/components/section-shapes'

type AppIcon = {
  name: string
  src: string
  frame: string
  glow: string
  pad?: string
}

const appGroups: AppIcon[][] = [
  [
    { name: 'Adobe Photoshop', src: '/icons/photoshop.svg', frame: 'bg-[#001e36]', glow: 'rgba(49,168,255,0.55)' },
  ],
  [
    { name: 'Adobe Illustrator', src: '/icons/illustrator.svg', frame: 'bg-[#330000]', glow: 'rgba(255,154,0,0.5)' },
  ],
  [
    { name: 'Midjourney', src: '/icons/midjourney.svg', frame: 'bg-[#0c0c12]', glow: 'rgba(255,255,255,0.35)' },
    { name: 'Adobe Firefly', src: '/icons/adobe-firefly.svg', frame: 'bg-[#1c0a09]', glow: 'rgba(235,16,0,0.55)' },
    { name: 'Runway', src: '/icons/runway.svg', frame: 'bg-[#0c0c12]', glow: 'rgba(255,255,255,0.35)' },
  ],
]

export function Toolkit() {
  const { dict } = useI18n()
  const copy = dict.toolkit

  const tools = [
    { name: 'Photoshop', use: copy.uses[0], apps: appGroups[0] },
    { name: 'Illustrator', use: copy.uses[1], apps: appGroups[1] },
    { name: copy.aiTools, use: copy.uses[2], apps: appGroups[2] },
  ]

  return (
    <section
      id="toolkit"
      className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal from="up" className="flex flex-col items-center gap-5">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="flex flex-col items-center font-display uppercase leading-[0.86] tracking-[-0.02em]">
              <ExtrudeText className="text-[clamp(2rem,10.2vw,8.75rem)]">
                {copy.headingTop}
              </ExtrudeText>
              <span className="text-outline -mt-[0.08em] translate-x-[2%] text-[clamp(2rem,10.2vw,8.75rem)] italic leading-[0.9]">
                {copy.headingBottom}
              </span>
            </h2>
          </Reveal>
          <Reveal from="right" delay={140}>
            <p className="mx-auto max-w-md text-balance text-xs font-semibold uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
              {copy.intro}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {tools.map((tool, index) => {
            const compact = tool.apps.length > 1
            return (
              <li key={tool.name} className="h-full">
                <Reveal
                  from={(['left', 'up', 'right'] as const)[index % 3]}
                  delay={(index % 3) * 130}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col gap-6 rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-aqua/40 hover:shadow-[0_24px_60px_-30px_rgba(99,228,255,0.5)]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5" aria-hidden="true">
                        {tool.apps.map((app) => (
                          <span
                            key={app.name}
                            style={{ '--app-glow': app.glow } as React.CSSProperties}
                            className={`flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-white/12 transition-shadow duration-500 group-hover:shadow-[0_16px_34px_-14px_var(--app-glow)] ${
                              compact ? 'size-12 rounded-full' : 'size-14 rounded-[14px]'
                            } ${app.frame} ${app.pad ?? ''}`}
                          >
                            <img
                              src={app.src}
                              alt=""
                              width={112}
                              height={112}
                              loading="lazy"
                              decoding="async"
                              className="size-full object-contain"
                            />
                          </span>
                        ))}
                      </div>
                      <span className="pt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-xl uppercase leading-none tracking-tight text-foreground md:text-2xl">
                        {tool.name}
                      </h3>
                      <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                        {tool.use}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      <ToolkitShapes />
    </section>
  )
}
