'use client'

import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'

export function ThemeToggle() {
  const { dict } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const label = isLight ? dict.header.toDark : dict.header.toLight

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-full border border-border bg-surface/70 text-foreground backdrop-blur-xl transition-colors hover:border-aqua/50 hover:text-aqua',
        'shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)]',
      )}
    >
      {isLight ? (
        <Moon className="size-4" aria-hidden="true" />
      ) : (
        <Sun className="size-4" aria-hidden="true" />
      )}
    </button>
  )
}
