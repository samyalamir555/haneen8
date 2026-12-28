import { cn } from '@/lib/utils'

type MarqueeProps = {
  children: React.ReactNode
  className?: string
  duration?: number
  reverse?: boolean
}

export function Marquee({ children, className, duration = 36, reverse = false }: MarqueeProps) {
  return (
    <div className={cn('marquee-wrap relative flex overflow-hidden', className)}>
      <div
        className={cn('marquee', reverse && 'marquee-reverse')}
        style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
