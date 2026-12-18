'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { contactInfo } from '../../data/contact'
import { MagneticButton } from '../ui/MagneticButton'

const FOOTER_LINKS = [
  { label: 'Products', to: '/products' },
  { label: 'Works', to: '/works' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const SOCIAL_LINKS = [
  {
    label: 'X',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM2.75 9.5h4.46V21H2.75V9.5zm7.15 0h4.27v1.57h.06c.6-1.13 2.05-2.32 4.22-2.32 4.51 0 5.34 2.97 5.34 6.83V21h-4.45v-4.8c0-1.14-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.53V21H9.9V9.5z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
      </svg>
    ),
  },
]

const MARQUEE_ITEMS = ['MAXREIN', 'MAXREIN', 'MAXREIN', 'MAXREIN']

export function Footer() {
  const scopeRef = useRef(null)
  const marqueeRef = useRef(null)

  useGSAP(
    () => {
      const track = marqueeRef.current
      if (!track) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        })
        return () => tween.kill()
      })

      return () => mm.revert()
    },
    { scope: scopeRef }
  )

  return (
    <footer ref={scopeRef} className="relative overflow-hidden border-t border-black/[0.08] bg-white pt-20 md:pt-24">
      {/* Seamless Full-Width Website Footer CTA */}
      <div className="relative w-full px-5 sm:px-6 lg:px-8 xl:px-10 pb-20 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[44%] overflow-hidden"
        >
          <img
            src="/media/wave-ribbons.webp"
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover object-right select-none"
          />
          <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-white via-white/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            START A &nbsp; <span className="text-accent-text">PROJECT</span>
          </p>

          <h2 className="font-display text-6xl font-bold tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-[0.95]">
            Let&apos;s <span className="text-accent-text">build</span> it.
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
            Have an idea or product roadmap? Let&apos;s turn it into fast, modern software.
          </p>

          <div className="mt-8">
            <MagneticButton
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#B8F227] bg-white py-2 pr-2 pl-6 font-display text-sm font-semibold text-ink shadow-sm transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Get in Touch</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Exact Single-Row Bottom Footer Bar matching your uploaded image */}
      <div className="w-full border-t border-black/[0.08] bg-white">
        <div className="flex w-full flex-col lg:flex-row lg:items-stretch">
          {/* Left + Center-Left + Social Icons */}
          <div className="flex flex-1 flex-wrap items-center justify-between gap-6 px-5 py-5 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex flex-wrap items-center gap-5 sm:gap-8">
              <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink">
                <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
                  <path d="M5 5L12 12M16 16L23 23M23 5L5 23" stroke="#B8F227" strokeWidth="4.5" strokeLinecap="round" />
                </svg>
                <span>Maxrein</span>
              </Link>
              <p className="text-[11px] text-muted">
                &copy; {new Date().getFullYear()} {contactInfo.company}. All rights reserved.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 sm:gap-7">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.to}
                  href={link.to}
                  className="text-xs font-medium text-ink/85 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-5 text-ink">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="transition-opacity duration-200 hover:opacity-60"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right-Side Separated Marquee Strip */}
          <div
            aria-hidden="true"
            className="flex w-full items-center overflow-hidden border-t border-black/[0.08] py-4 select-none lg:w-[32%] lg:border-t-0 lg:border-l lg:py-0"
          >
            <div ref={marqueeRef} className="flex w-max items-center whitespace-nowrap will-change-transform">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-5 pr-5">
                  <span
                    className={`font-display text-2xl font-medium tracking-[0.06em] sm:text-[1.7rem] ${
                      idx % 2 === 0 ? 'text-ink/65' : 'text-ink/50'
                    }`}
                  >
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
