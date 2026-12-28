import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { HirePill } from '@/components/hire-pill'
import { PageBackdrop } from '@/components/page-backdrop'
import { SiteHeader } from '@/components/site-header'
import { TickerBand } from '@/components/ticker-band'
import { Toolkit } from '@/components/toolkit'
import { Work } from '@/components/work'

export default function Page() {
  return (
    <>
      <PageBackdrop />
      <SiteHeader />
      <main>
        <Hero />
        <TickerBand />
        <About />
        <Work />
        <Toolkit />
        <Contact />
      </main>
      <HirePill />
    </>
  )
}
