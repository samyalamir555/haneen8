'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

// Stagger multiplier so the reveal cascade reads at a slower, calmer pace.
const STAGGER_SCALE = 1.6

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  from?: 'up' | 'left' | 'right'
}

export function Reveal({ children, className, delay = 0, from = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      node.dataset.visible = 'true'
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.visible = 'true'
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={from}
      className={cn('reveal', className)}
      style={
        delay
          ? ({ '--reveal-delay': `${Math.round(delay * STAGGER_SCALE)}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  )
}
