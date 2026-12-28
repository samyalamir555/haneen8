'use client'

import { Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'

export function ThemeToggle() {
  const { dict } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const isDay = theme === 'light'
  const label = isDay ? dict.header.toNight : dict.header.toDay

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'group relative grid size-12 shrink-0 place-items-center rounded-full border border-border backdrop-blur-xl transition-colors',
        isDay
          ? 'bg-surface/85 shadow-[0_16px_50px_-24px_rgba(0,0,0,0.5)]'
          : 'bg-surface/70 shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)]',
        'hover:border-lamp/60',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'bulb-halo absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,194,74,0.55),rgba(255,194,74,0)_68%)]',
          isDay ? 'opacity-100 scale-100' : 'opacity-0 scale-50',
        )}
      />
      <Lightbulb
        aria-hidden="true"
        strokeWidth={1.8}
        className={cn(
          'relative size-[18px] transition-all duration-500',
          isDay
            ? 'fill-lamp text-lamp drop-shadow-[0_0_10px_rgba(217,138,0,0.6)]'
            : 'fill-transparent text-aqua drop-shadow-[0_0_8px_rgba(99,228,255,0.45)]',
        )}
      />
    </button>
  )
}
