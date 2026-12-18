'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const Threads = dynamic(() => import('../Threads'), { ssr: false })

const HERO_SLIDES = [
  {
    eyebrow: 'SOFTWARE  SOLUTIONS',
    sub: 'Innovative solutions. Modern experiences.\nBuilt for what\'s next.',
  },
  {
    eyebrow: 'WEB  PLATFORMS',
    sub: 'Fast, scalable Next.js & React applications.\nEngineered for real-world growth.',
  },
  {
    eyebrow: 'MOBILE  APPLICATIONS',
    sub: 'Fluid native & cross-platform mobile apps.\nDesigned for everyday speed.',
  },
  {
    eyebrow: 'APPLIED  AI  SYSTEMS',
    sub: 'Practical automation & intelligent workflows.\nBuilt around your business.',
  },
  {
    eyebrow: 'PRODUCT  DESIGN',
    sub: 'Minimal interfaces & kinetic motion systems.\nCrafted with precision.',
  },
]

export function Hero() {
  const containerRef = useRef(null)
  const slideSubRef = useRef(null)
  const heroCopyRef = useRef(null)
  const ribbonRef = useRef(null)
  const [mountThreads, setMountThreads] = useState(false)
  const [slideIndex, setSlideIndex] = useState(1)
  const activeSlide = HERO_SLIDES[slideIndex - 1] || HERO_SLIDES[0]

  useEffect(() => {
    let cancelled = false
    let cleanupGsap = null
    let timerId = null
    let idleId = null

    const init = async () => {
      if (cancelled) return
      setMountThreads(true)

      const { gsap } = await import('../../lib/gsap')
      if (cancelled) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (ribbonRef.current) {
          gsap.fromTo(
            ribbonRef.current,
            { scale: 1, yPercent: 0 },
            {
              scale: 1.09,
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          )
        }

        if (heroCopyRef.current) {
          gsap.to(heroCopyRef.current, {
            yPercent: -10,
            scale: 0.96,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          })
        }
      })

      cleanupGsap = () => mm.revert()
    }

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(init, { timeout: 800 })
    } else {
      timerId = window.setTimeout(init, 150)
    }

    return () => {
      cancelled = true
      if (timerId !== null) window.clearTimeout(timerId)
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      cleanupGsap?.()
    }
  }, [])

  const handleSlideChange = async (nextIndex) => {
    setSlideIndex(nextIndex)
    if (slideSubRef.current) {
      const { gsap } = await import('../../lib/gsap')
      gsap.fromTo(
        slideSubRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' }
      )
    }
  }

  const handlePrev = () => handleSlideChange(slideIndex <= 1 ? 5 : slideIndex - 1)
  const handleNext = () => handleSlideChange(slideIndex >= 5 ? 1 : slideIndex + 1)

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden border-b border-black/[0.07] bg-white text-ink flex flex-col justify-between pt-24 pb-8 md:pt-28"
    >
      {/* Full-bleed Hero Threads WebGL background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
      >
        <div
          ref={ribbonRef}
          className="relative h-full w-full will-change-transform select-none"
        >
          {mountThreads && (
            <Threads
              color={[0.769, 0.973, 0.165]}
              accentColor={[0.302, 0.486, 0.059]}
              lineCount={60}
              amplitude={1.5}
              distance={0.35}
              enableMouseInteraction={true}
              className="h-full w-full"
            />
          )}
        </div>
        {/* Subtle white gradient overlay for crisp text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent lg:w-[62%]" />
        <div className="absolute inset-0 bg-white/35 lg:hidden" />
      </div>

      {/* Left Headline Column */}
      <div className="relative z-20 flex w-full flex-1 items-center px-5 sm:px-6 lg:px-8 xl:px-10">
        <div ref={heroCopyRef} className="max-w-xl py-8 lg:py-12 will-change-transform">
          <div className="mb-6 flex items-center gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
              {activeSlide.eyebrow}
            </span>
            <span className="h-px w-16 bg-ink/25" aria-hidden="true" />
          </div>

          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            We build
            <br />
            software that
            <br />
            <span className="text-accent-text">moves</span> business.
          </h1>

          <div className="mt-8 space-y-7">
            <p
              ref={slideSubRef}
              className="max-w-sm whitespace-pre-line text-sm leading-relaxed text-muted md:text-base"
            >
              {activeSlide.sub}
            </p>

            <Link
              href="/works"
              data-cursor="Explore"
              className="group inline-flex items-center gap-4 text-sm font-semibold text-ink transition-opacity duration-200 hover:opacity-80"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-ink shadow-sm transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 16 16" className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5-9-5.5z" />
                </svg>
              </span>
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Hero Bar */}
      <div className="relative z-20 flex w-full items-center justify-between px-5 pt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:px-6 lg:px-8 xl:px-10">
        <span className="border-l border-ink/30 pl-3">SCROLL TO EXPLORE</span>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="font-semibold text-ink">
              {String(slideIndex).padStart(2, '0')}
            </span>
            <span className="text-muted/60">05</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous highlight"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white/90 text-ink transition-colors hover:border-ink/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next highlight"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white/90 text-ink transition-colors hover:border-ink/40"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
