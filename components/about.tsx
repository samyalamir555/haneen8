'use client'

import { ArrowUpRight } from 'lucide-react'
import { ExtrudeText } from '@/components/extrude-text'
import { useI18n } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { AboutShapes } from '@/components/section-shapes'
import { SOCIAL_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

export function About() {
  const { dict } = useI18n()
  const copy = dict.about

  const socials = [
    {
      label: copy.facebookLabel,
      href: SOCIAL_LINKS.facebook,
      src: '/icons/facebook.svg',
      shape: 'rounded-full',
      glow: 'rgba(8,102,255,0.6)',
    },
    {
      label: copy.instagramLabel,
      href: SOCIAL_LINKS.instagram,
      src: '/icons/instagram.svg',
      shape: 'rounded-[14px]',
      glow: 'rgba(221,42,123,0.6)',
    },
    {
      label: copy.whatsappLabel,
      href: SOCIAL_LINKS.whatsapp,
      src: '/icons/whatsapp.svg',
      shape: 'rounded-full',
      glow: 'rgba(37,211,102,0.6)',
    },
  ]

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <Reveal from="left" className="mx-auto w-full max-w-sm lg:mx-0">
          <figure>
            <div className="relative overflow-hidden rounded-[2rem] border border-aqua/30 bg-aqua/10 shadow-[0_0_90px_-24px_rgba(99,228,255,0.55)]">
              <img
                src="/images/portrait.jpg"
                alt={copy.portraitAlt}
                width={895}
                height={1120}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ultra/50 to-transparent"
              />
              <span className="absolute start-4 top-4 rounded-full border border-background/25 bg-background/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-aqua backdrop-blur">
                {copy.portraitBadge}
              </span>
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-b border-border pb-4 text-center">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ultra">
                {copy.nameLatin}
              </span>
              <span lang="ar" dir="rtl" className="text-base font-extrabold leading-none text-ultra">
                {copy.nameArabic}
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal from="right" className="flex flex-col gap-5">
            <p className="eyebrow">{copy.eyebrow}</p>
            <div className="relative w-fit">
              <h2 className="font-display leading-[0.85]">
                <ExtrudeText className="text-[clamp(3.4rem,8.5vw,8.5rem)] uppercase tracking-[-0.03em]">
                  {copy.heading}
                </ExtrudeText>
              </h2>
            </div>
          </Reveal>

          <Reveal from="left" delay={120}>
            <div className="max-w-2xl space-y-4 text-sm font-medium leading-relaxed text-foreground/85 md:text-[15px]">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-background transition-colors hover:bg-foreground"
              >
                {copy.ctaContact}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                {copy.ctaExperience}
              </a>
              <a
                href="#toolkit"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                {copy.ctaSoftware}
              </a>
            </div>
          </Reveal>

          <Reveal from="up" delay={260}>
            <dl className="grid gap-6 border-t border-border pt-7 sm:grid-cols-2">
              <div className="flex flex-col gap-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  {copy.contactLabel}
                </dt>
                <dd className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  <span className="relative inline-flex items-center gap-3">
                    {socials.map(({ label, href, src, shape, glow }) => {
                      const badge = (
                        <span
                          style={{ '--social-glow': glow } as React.CSSProperties}
                          className={cn(
                            'flex size-11 items-center justify-center overflow-hidden ring-1 ring-white/15 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:shadow-[0_16px_30px_-12px_var(--social-glow)]',
                            shape,
                          )}
                        >
                          <img
                            src={src}
                            alt=""
                            width={88}
                            height={88}
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover"
                          />
                        </span>
                      )

                      return href ? (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="group inline-flex rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
                        >
                          {badge}
                        </a>
                      ) : (
                        <span
                          key={label}
                          role="img"
                          aria-label={label}
                          className="group inline-flex rounded-2xl"
                        >
                          {badge}
                        </span>
                      )
                    })}
                  </span>
                </dd>
              </div>
              <div className="flex flex-col gap-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  {copy.portfolioLabel}
                </dt>
                <dd className="text-base font-bold tracking-wide text-foreground">
                  {copy.portfolioValue}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>

      <AboutShapes />
    </section>
  )
}
