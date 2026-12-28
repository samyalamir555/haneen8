import { cn } from '@/lib/utils'

type ExtrudeTextProps = {
  children: string
  className?: string
}

export function ExtrudeText({ children, className }: ExtrudeTextProps) {
  return (
    <span className={cn('extrude', className)} data-text={children}>
      <span className="extrude-face">{children}</span>
    </span>
  )
}
