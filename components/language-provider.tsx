'use client'

import { createContext, useContext } from 'react'
import { getDictionary, type Dictionary } from '@/lib/i18n/dictionaries'

type LanguageContextValue = {
  dir: 'ltr'
  dict: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const value: LanguageContextValue = {
  dir: 'ltr',
  dict: getDictionary(),
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useI18n must be used inside LanguageProvider')
  return context
}
