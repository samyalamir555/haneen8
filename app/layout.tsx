import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Anton, Cairo } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'
import { ThemeProvider, type Theme } from '@/components/theme-provider'
import { getDictionary } from '@/lib/i18n/dictionaries'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const { meta } = getDictionary()

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: [
    'Haneen El-Sherbeny',
    'graphic designer',
    'social media design',
    'digital content creation',
    'brand identity',
    'portfolio 2026',
  ],
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
  },
}

export async function generateViewport(): Promise<Viewport> {
  const cookieStore = await cookies()
  const lit = cookieStore.get('theme')?.value === 'light'

  return {
    themeColor: lit ? '#f4efff' : '#05030c',
    colorScheme: 'dark light',
    width: 'device-width',
    initialScale: 1,
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const theme: Theme = cookieStore.get('theme')?.value === 'light' ? 'light' : 'dark'

  return (
    <html
      lang="en"
      dir="ltr"
      data-theme={theme}
      className={`${anton.variable} ${cairo.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider initialTheme={theme}>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
