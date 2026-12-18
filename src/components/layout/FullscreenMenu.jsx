'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { contactInfo } from '../../data/contact'

const MENU_LINKS = [
  { index: '01', label: 'Home', to: '/' },
  { index: '02', label: 'Products', to: '/products' },
  { index: '03', label: 'Works', to: '/works' },
  { index: '04', label: 'About', to: '/about' },
  { index: '05', label: 'Contact', to: '/contact' },
]

export function FullscreenMenu({ isOpen, onClose }) {
  const scopeRef = useRef(null)
  const backdropRef = useRef(null)
  const panelRef = useRef(null)
  const pathname = usePathname()

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  useGSAP(
    () => {
      if (!isOpen) return

      const backdrop = backdropRef.current
      const panel = panelRef.current
      const links = gsap.utils.toArray('.menu-link-item')
      const meta = gsap.utils.toArray('.menu-meta-item')
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35 })
          .fromTo(panel, { yPercent: -6, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45 }, '<0.05')
          .fromTo(links, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06 }, '<0.1')
          .fromTo(meta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 }, '<0.15')
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([backdrop, panel, ...links, ...meta], { opacity: 1, y: 0, yPercent: 0 })
      })

      return () => mm.revert()
    },
    { scope: scopeRef, dependencies: [isOpen] }
  )

  if (!isOpen) return null

  return (
    <div
      ref={scopeRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        className="absolute inset-0 bg-bg/95 backdrop-blur-2xl will-change-[opacity]"
      />

      <div
        ref={panelRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose?.()
        }}
        className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 py-6 md:px-10 md:py-8 will-change-transform"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            data-cursor="true"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-200 hover:border-accent hover:bg-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Fullscreen navigation" className="my-auto py-8">
          <ul className="space-y-3 md:space-y-4">
            {MENU_LINKS.map((item) => {
              const isActive = pathname === item.to
              return (
                <li key={item.to} className="menu-link-item overflow-hidden will-change-transform">
                  <Link
                    href={item.to}
                    onClick={onClose}
                    data-cursor="open"
                    className={`group flex items-baseline justify-between border-b border-border/60 py-3 transition-colors duration-200 md:py-4 ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 md:gap-8">
                      <span className="font-display text-xs tracking-widest text-accent-text">
                        {item.index}
                      </span>
                      <span className="font-display text-4xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl md:text-6xl">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-6 w-6 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="grid gap-4 border-t border-border pt-6 text-sm text-muted sm:grid-cols-3">
          <div className="menu-meta-item">
            <p className="text-xs uppercase tracking-widest text-muted/70">Company</p>
            <p className="mt-1 text-ink">{contactInfo.company}</p>
          </div>
          <div className="menu-meta-item">
            <p className="text-xs uppercase tracking-widest text-muted/70">Email</p>
            <p className="mt-1 text-ink">{contactInfo.email}</p>
          </div>
          <div className="menu-meta-item">
            <p className="text-xs uppercase tracking-widest text-muted/70">Location</p>
            <p className="mt-1 text-ink">{contactInfo.location}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FullscreenMenu
