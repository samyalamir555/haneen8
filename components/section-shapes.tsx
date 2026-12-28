'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

type ShapeSide = 'left' | 'right'

type ShapeProps = {
  src: string
  width: string
  className: string
  side: ShapeSide
  delay?: string
  revealDelay?: number
  tilt?: string
}

function Shape({
  src,
  width,
  className,
  side,
  delay = '0s',
  revealDelay = 0,
  tilt = '0deg',
}: ShapeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      node.dataset.shapeVisible = 'true'
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.shapeVisible = 'true'
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ width }}
      className={`pointer-events-none absolute -z-10 hidden aspect-square select-none sm:block ${className}`}
    >
      <div
        data-shape-reveal={side}
        style={{ '--shape-delay': `${revealDelay}ms` } as CSSProperties}
        className="shape-reveal size-full"
      >
        <div
          className="bg-float size-full"
          style={{ '--bg-delay': delay, '--bg-tilt': tilt } as CSSProperties}
        >
          <Image
            src={src}
            alt=""
            width={460}
            height={460}
            sizes="(max-width: 768px) 40vw, 320px"
            draggable={false}
            className="size-full select-none object-contain [filter:drop-shadow(0_10px_30px_rgba(120,96,255,0.28))]"
          />
        </div>
      </div>
    </div>
  )
}

export function AboutShapes() {
  return (
    <Shape
      src="/images/shape-gem.webp"
      width="clamp(112px, 12vw, 210px)"
      className="end-[4%] top-[8%]"
      side="right"
      delay="-7s"
      tilt="5deg"
    />
  )
}

export function WorkShapes() {
  return (
    <>
      <Shape
        src="/images/shape-like.webp"
        width="clamp(118px, 11.5vw, 190px)"
        className="start-[3%] top-[11%]"
        side="left"
        revealDelay={160}
        delay="-3s"
        tilt="-6deg"
      />
      <Shape
        src="/images/shape-cursor.webp"
        width="clamp(150px, 17vw, 280px)"
        className="end-[2%] top-[16%]"
        side="right"
        revealDelay={420}
        delay="-9s"
        tilt="-10deg"
      />
    </>
  )
}

export function ToolkitShapes() {
  return (
    <Shape
      src="/images/shape-sphere.webp"
      width="clamp(120px, 12vw, 200px)"
      className="end-[3%] top-[10%]"
      side="right"
      delay="-10s"
      tilt="-5deg"
    />
  )
}

export function ContactShapes() {
  return (
    <>
      <Shape
        src="/images/shape-bolt.webp"
        width="clamp(120px, 11vw, 190px)"
        className="start-[5%] top-[18%]"
        side="left"
        revealDelay={120}
        delay="-1s"
        tilt="-8deg"
      />
      <Shape
        src="/images/shape-sparkle.webp"
        width="clamp(96px, 9vw, 150px)"
        className="end-[6%] bottom-[26%]"
        side="right"
        revealDelay={460}
        delay="-8s"
        tilt="6deg"
      />
    </>
  )
}
