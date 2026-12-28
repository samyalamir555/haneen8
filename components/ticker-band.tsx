'use client'

import { Sparkles } from 'lucide-react'
import { Marquee } from '@/components/marquee'
import { useI18n } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'

export function TickerBand() {
  const { dict } = useI18n()

  return (
    <Reveal from="left" delay={200} className="relative overflow-hidden py-5">
      <Marquee duration={40}>
        {dict.ticker.map((item) => (
          <span
            key={item}
            className="flex items-center gap-8 pe-8 text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground md:text-sm"
          >
            {item}
            <Sparkles className="size-4 shrink-0 text-aqua" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </Reveal>
  )
}
