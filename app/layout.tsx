import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Cairo } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'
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

export const viewport: Viewport = {
  themeColor: '#05030c',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className={`${anton.variable} ${cairo.variable} bg-background`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
