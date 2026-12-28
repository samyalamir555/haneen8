'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/components/language-provider'

export function HirePill() {
  const { dict } = useI18n()
  const [dismissed, setDismissed] = useState(false)
  const [atContact, setAtContact] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    if (!contact || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => setAtContact(entries[0].isIntersecting),
      { threshold: 0.12 },
    )
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  if (dismissed) return null

  return (
    <div
      className={cn(
        'fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md transition-all duration-500 sm:inset-x-auto sm:bottom-6 sm:end-6 sm:mx-0 sm:w-[25rem]',
        atContact ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <div className="animate-in fade-in slide-in-from-bottom-4 flex items-center gap-3 rounded-2xl border border-border bg-surface/90 p-2.5 ps-3 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl duration-700">
        <img
          src="/images/portrait.jpg"
          alt=""
          width={80}
          height={80}
          className="size-10 shrink-0 rounded-xl object-cover object-top ring-1 ring-aqua/40"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-extrabold uppercase tracking-[0.14em] text-foreground">
            <span className="sm:hidden">{dict.hirePill.short}</span>
            <span className="hidden sm:inline">{dict.hirePill.long}</span>
          </p>
          <p className="mt-0.5 truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-aqua">
            {dict.hirePill.role}
          </p>
        </div>
        <a
          href="#contact"
          className="shrink-0 rounded-full bg-aqua px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-background transition-colors hover:bg-foreground"
        >
          {dict.hirePill.cta}
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={dict.hirePill.dismiss}
          className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
