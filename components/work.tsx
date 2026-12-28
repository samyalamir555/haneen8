'use client'

import { useState } from 'react'
import { ExtrudeText } from '@/components/extrude-text'
import { useI18n } from '@/components/language-provider'
import { ProjectDialog } from '@/components/project-dialog'
import { Reveal } from '@/components/reveal'
import { WorkCard } from '@/components/work-card'
import { projects as baseProjects } from '@/lib/projects'
import { format } from '@/lib/i18n/config'
import { WorkShapes } from '@/components/section-shapes'

export function Work() {
  const { dict } = useI18n()
  const [selected, setSelected] = useState<number | null>(null)
  const copy = dict.work

  const projects = baseProjects.map((project, index) => {
    const local = dict.projects[index]
    return local
      ? {
          ...project,
          category: local.category,
          description: local.description,
          deliverables: local.deliverables,
        }
      : project
  })

  const openLabel = (title: string) => format(copy.openProject, { title })

  return (
    <section id="work" className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal from="up" className="flex flex-col items-center gap-5 text-center">
          <p className="eyebrow">{copy.eyebrow}</p>
          <div className="relative">
            <h2 className="flex flex-col items-center font-display uppercase leading-[0.86] tracking-[-0.02em]">
              <ExtrudeText className="text-[clamp(2rem,10.2vw,8.75rem)]">{copy.headingTop}</ExtrudeText>
              <span className="text-outline -mt-[0.08em] translate-x-[2%] text-[clamp(2rem,10.2vw,8.75rem)] italic leading-[0.9]">
                {copy.headingBottom}
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-balance text-sm font-semibold uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
            {copy.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <Reveal from="left" className="sm:col-span-2 lg:col-span-2">
            <WorkCard
              project={projects[0]}
              index={0}
              priority
              ariaLabel={openLabel(projects[0].title)}
              onOpen={() => setSelected(0)}
              className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[31.5rem]"
            />
          </Reveal>

          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-2 lg:gap-5">
            <Reveal from="right" delay={120} className="h-full">
              <WorkCard
                project={projects[1]}
                index={1}
                ariaLabel={openLabel(projects[1].title)}
                onOpen={() => setSelected(1)}
                className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[15rem]"
              />
            </Reveal>
            <Reveal from="right" delay={240} className="h-full">
              <WorkCard
                project={projects[2]}
                index={2}
                ariaLabel={openLabel(projects[2].title)}
                onOpen={() => setSelected(2)}
                className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[15rem]"
              />
            </Reveal>
          </div>

          {projects.slice(3).map((project, i) => (
            <Reveal key={project.title} from={(['left', 'up', 'right'] as const)[i % 3]} delay={(i % 3) * 120}>
              <WorkCard
                project={project}
                index={i + 3}
                ariaLabel={openLabel(project.title)}
                onOpen={() => setSelected(i + 3)}
                className="aspect-[4/5]"
              />
            </Reveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
      >
        <span className="h-16 w-px bg-gradient-to-b from-transparent via-aqua/70 to-aqua" />
        <span className="text-[11px] font-bold uppercase tracking-[0.6em] text-aqua [writing-mode:vertical-rl]">
          {copy.keepScrolling}
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-aqua via-aqua/70 to-transparent" />
      </div>

      {selected !== null && (
        <ProjectDialog
          key={projects[selected].title}
          project={projects[selected]}
          index={selected}
          total={projects.length}
          onClose={() => setSelected(null)}
          onNext={() => setSelected((selected + 1) % projects.length)}
        />
      )}

      <WorkShapes />
    </section>
  )
}
