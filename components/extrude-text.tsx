'use client'

import { useRef, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'

type ExtrudeTextProps = {
  children: string
  className?: string
}

export function ExtrudeText({ children, className }: ExtrudeTextProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const setOffset = (x: number, y: number) => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--ex', x.toFixed(3))
    node.style.setProperty('--ey', y.toFixed(3))
  }

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!node || event.pointerType === 'touch') return
    const rect = node.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    setOffset(
      ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    )
  }

  return (
    <span
      ref={ref}
      className={cn('extrude', className)}
      data-text={children}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') ref.current?.style.setProperty('--shine', '1')
      }}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        const node = ref.current
        if (!node) return
        node.style.setProperty('--shine', '0')
        setOffset(0, 0)
      }}
    >
      <span className="extrude-face">{children}</span>
    </span>
  )
}
