'use client'

import { useRef } from 'react'
import { Lightbulb, Palette, Code2, Rocket } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { processSteps } from '../../data/process'

const STEP_ICONS = [Lightbulb, Palette, Code2, Rocket]

export function ProcessSection() {
  const sectionRef = useRef(null)
  const desktopLineRef = useRef(null)
  const mobileLineRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (desktopLineRef.current) {
          gsap.fromTo(
            desktopLineRef.current,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: '.process-grid',
                start: 'top 78%',
                end: 'bottom 58%',
                scrub: 0.7,
              },
            }
          )
        }

        gsap.from('.process-node', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 80%',
            once: true,
          },
        })
      })

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        if (mobileLineRef.current) {
          gsap.fromTo(
            mobileLineRef.current,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: '.process-grid',
                start: 'top 80%',
                end: 'bottom 60%',
                scrub: 0.7,
              },
            }
          )
        }

        gsap.from('.process-node', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 82%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-24 text-ink md:py-32 border-b border-black/[0.06]"
    >
      <div className="w-full px-5 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              OUR &nbsp; <span className="text-accent-text">PROCESS</span>
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              From concept
              <br />
              to <span className="text-accent-text">impact.</span>
            </h2>
          </div>

          <div className="process-grid relative lg:col-span-8">
            {/* Desktop horizontal SVG connector */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-8 right-8 top-6 hidden h-1 w-[calc(100%-4rem)] lg:block"
            >
              <line
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="rgba(17, 17, 19, 0.12)"
                strokeWidth="2"
              />
              <line
                ref={desktopLineRef}
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="#B8F227"
                strokeWidth="2.5"
              />
            </svg>

            {/* Mobile vertical SVG connector */}
            <svg
              aria-hidden="true"
              viewBox="0 0 4 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-8 left-6 top-6 block h-[calc(100%-3.5rem)] w-1 lg:hidden"
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="1000"
                stroke="rgba(17, 17, 19, 0.12)"
                strokeWidth="2"
              />
              <line
                ref={mobileLineRef}
                x1="2"
                y1="0"
                x2="2"
                y2="1000"
                stroke="#B8F227"
                strokeWidth="2.5"
              />
            </svg>

            {/* Clean open timeline nodes matching reference (no heavy cards) */}
            <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
              {processSteps.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length]
                return (
                  <li
                    key={item.id}
                    className="process-node relative pl-16 lg:pl-0 lg:pt-16"
                  >
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.description}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
