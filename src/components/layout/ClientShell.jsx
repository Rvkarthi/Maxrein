'use client'

import { useLenisScroll } from '../../hooks/useLenisScroll'
import { ScrollProgress } from '../ui/ScrollProgress'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'

export function ClientShell({ children }) {
  useLenisScroll()

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  )
}

export default ClientShell
