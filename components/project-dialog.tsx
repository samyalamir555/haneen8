'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/projects'
import { format } from '@/lib/i18n/config'
import { useI18n } from '@/components/language-provider'

type ProjectDialogProps = {
  project: Project
  index: number
  total: number
  onClose: () => void
  onNext: () => void
}

export function ProjectDialog({ project, index, total, onClose, onNext }: ProjectDialogProps) {
  const { dict } = useI18n()
  const copy = dict.work
  const [imageIndex, setImageIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const galleryLength = project.gallery.length
  const activeImage = project.gallery[imageIndex]

  const showImage = useCallback(
    (next: number) => setImageIndex(((next % galleryLength) + galleryLength) % galleryLength),
    [galleryLength],
  )

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showImage(imageIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showImage(imageIndex - 1)
      } else if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [imageIndex, onClose, showImage])

  if (!mounted) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[70] overflow-y-auto bg-background/85 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="flex min-h-full items-start justify-center p-3 sm:p-6 lg:items-center"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-title-${index}`}
          className="animate-in fade-in zoom-in-95 relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)] duration-300 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="absolute end-4 top-4 z-20 grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:text-aqua"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          <div className="flex flex-col gap-3 p-4 sm:p-5 lg:p-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-background">
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                decoding="async"
                className="animate-in fade-in size-full object-cover duration-500"
              />
              <span className="absolute start-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur">
                {imageIndex + 1} / {galleryLength}
              </span>
              {galleryLength > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => showImage(imageIndex - 1)}
                    aria-label={copy.prevImage}
                    className="absolute start-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:bg-aqua hover:text-background"
                  >
                    <ChevronLeft className="size-5 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => showImage(imageIndex + 1)}
                    aria-label={copy.nextImage}
                    className="absolute end-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:bg-aqua hover:text-background"
                  >
                    <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {galleryLength > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {project.gallery.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={format(copy.showImage, { n: i + 1, total: galleryLength })}
                    aria-current={i === imageIndex}
                    className={cn(
                      'relative aspect-square cursor-pointer overflow-hidden rounded-xl border transition-all duration-300',
                      i === imageIndex
                        ? 'border-aqua ring-2 ring-aqua/40'
                        : 'border-border opacity-55 hover:opacity-100',
                    )}
                  >
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5 p-6 sm:p-8 lg:border-s lg:border-border lg:p-9">
            <div className="flex flex-col gap-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-aqua">
                {project.category}
              </p>
              <h3
                id={`project-title-${index}`}
                className="font-display text-3xl uppercase leading-[0.95] tracking-tight text-foreground sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-muted-foreground">
                {format(copy.projectMeta, {
                  year: project.year,
                  n: String(index + 1).padStart(2, '0'),
                  total: String(total).padStart(2, '0'),
                })}
              </p>
            </div>

            <p className="text-sm font-medium leading-relaxed text-foreground/85">
              {project.description}
            </p>

            <div className="flex flex-col gap-2.5 border-t border-border pt-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                {copy.deliverables}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                {copy.tools}
              </h4>
              <p className="text-sm font-semibold text-foreground/85">
                {project.tools.join(' · ')}
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-2.5 border-t border-border pt-5 sm:flex-row">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-aqua px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground"
              >
                {copy.startProject}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                {copy.nextProject}
                <ChevronRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
