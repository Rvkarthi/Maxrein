'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { MagneticButton } from '../ui/MagneticButton'
import { FullscreenMenu } from './FullscreenMenu'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Works', to: '/works' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const scopeRef = useRef(null)
  const headerRef = useRef(null)
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useGSAP(
    () => {
      const header = headerRef.current
      if (!header) return

      const mm = gsap.matchMedia()
      let isHidden = false

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = ScrollTrigger.create({
          start: 'top top',
          end: 'max',
          onUpdate: (self) => {
            const scrollY = self.scroll()
            setIsScrolled(scrollY > 32)

            if (menuOpen || scrollY < 80) {
              if (isHidden) {
                isHidden = false
                gsap.to(header, {
                  yPercent: 0,
                  duration: 0.4,
                  ease: 'power3.out',
                  overwrite: 'auto',
                })
              }
              return
            }

            if (self.direction === 1 && !isHidden) {
              isHidden = true
              gsap.to(header, {
                yPercent: -115,
                duration: 0.4,
                ease: 'power3.inOut',
                overwrite: 'auto',
              })
            } else if (self.direction === -1 && isHidden) {
              isHidden = false
              gsap.to(header, {
                yPercent: 0,
                duration: 0.45,
                ease: 'power3.out',
                overwrite: 'auto',
              })
            }
          },
        })

        return () => trigger.kill()
      })

      return () => mm.revert()
    },
    { scope: scopeRef, dependencies: [menuOpen] }
  )

  return (
    <div ref={scopeRef}>
      <header
        ref={headerRef}
        className={`fixed top-0 right-0 left-0 z-40 will-change-transform transition-colors duration-300 ${
          isScrolled
            ? 'border-b border-border bg-white/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-20 w-full items-center justify-between px-5 sm:px-6 lg:px-8 xl:px-10">
          <Link
            href="/"
            data-cursor="true"
            className="group inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-ink"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-7 w-7 transition-transform duration-300 group-hover:rotate-90"
              aria-hidden="true"
            >
              <path
                d="M5 5L12 12M16 16L23 23M23 5L5 23"
                stroke="#B8F227"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Maxrein</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  data-cursor="true"
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-ink" />
                  ) : null}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton
              to="/contact"
              className="hidden items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white shadow-sm transition-transform duration-300 hover:scale-[1.02] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              data-cursor="true"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-200 hover:border-ink/40 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

export default Navbar
