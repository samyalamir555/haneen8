import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/projects'

type WorkCardProps = {
  project: Project
  index: number
  onOpen: () => void
  ariaLabel: string
  className?: string
  priority?: boolean
}

export function WorkCard({
  project,
  index,
  onOpen,
  ariaLabel,
  className,
  priority = false,
}: WorkCardProps) {
  return (
    <article
      className={cn(
        'work-card group relative isolate h-full overflow-hidden rounded-2xl border border-border bg-surface',
        className,
      )}
    >
      <img
        src={project.image}
        alt={project.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/10 opacity-90 transition-opacity duration-500 group-hover:opacity-75"
      />

      <div className="relative flex h-full flex-col justify-between gap-6 p-5 md:p-6">
        <div className="flex items-start justify-between text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/70">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{project.year}</span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-aqua">
              {project.category}
            </p>
            <h3 className="mt-1.5 font-display text-xl uppercase leading-none tracking-tight text-foreground sm:text-2xl md:text-[1.7rem]">
              {project.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-foreground/25 bg-background/40 text-foreground backdrop-blur transition-colors duration-300 group-hover:border-aqua group-hover:bg-aqua group-hover:text-background"
          >
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={ariaLabel}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl"
      />
    </article>
  )
}
