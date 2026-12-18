'use client'

import dynamic from 'next/dynamic'
import { useLenisScroll } from '../../hooks/useLenisScroll'
import { Navbar } from './Navbar'
import { PageTransition } from './PageTransition'

const ScrollProgress = dynamic(
  () => import('../ui/ScrollProgress').then((m) => m.ScrollProgress),
  { ssr: false }
)
const Footer = dynamic(() => import('./Footer').then((m) => m.Footer))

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
