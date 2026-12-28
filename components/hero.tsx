'use client'

import { ArrowDown } from 'lucide-react'
import { HeroLockup } from '@/components/hero-lockup'
import { useI18n } from '@/components/language-provider'

export function Hero() {
  const { dict } = useI18n()

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <p
        aria-hidden="true"
        className="absolute start-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] font-bold uppercase tracking-[0.6em] text-ultra [writing-mode:vertical-rl] xl:block"
      >
        <span
          className="hero-rise-left block"
          style={{ '--rise-delay': '2500ms' } as React.CSSProperties}
        >
          {dict.hero.sideLabel}
        </span>
      </p>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-8 pt-24 md:px-8 md:pb-10 md:pt-32">
        <h1 className="sr-only">{dict.hero.srTitle}</h1>

        <div className="flex flex-1 items-center justify-center py-6 md:py-10">
          <div className="relative w-full max-w-[74rem]">
            <HeroLockup lines={dict.hero.lockup} />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5">
          <p
            className="hero-rise-left inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground backdrop-blur"
            style={{ '--rise-delay': '2800ms' } as React.CSSProperties}
          >
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-aqua" />
            </span>
            {dict.hero.available}
          </p>

          <a
            href="#about"
            className="hero-rise-right group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-muted-foreground transition-colors hover:text-foreground"
            style={{ '--rise-delay': '3100ms' } as React.CSSProperties}
          >
            {dict.hero.scroll}
            <span className="grid size-9 place-items-center rounded-full border border-border transition-colors group-hover:border-aqua group-hover:text-aqua">
              <ArrowDown className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
