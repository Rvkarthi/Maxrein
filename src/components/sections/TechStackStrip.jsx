'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'

const ROW_ONE = [
  'Next.js',
  'React',
  'TypeScript',
  'GSAP',
  'Tailwind CSS',
  'Lenis',
  'Node.js',
  'Python',
]

const ROW_TWO = [
  'Flutter',
  'React Native',
  'OpenAI',
  'PostgreSQL',
  'Figma',
  'Docker',
  'Vercel',
  'GraphQL',
]

export function TechStackStrip() {
  const scopeRef = useRef(null)
  const rowOneRef = useRef(null)
  const rowTwoRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (rowOneRef.current) {
          gsap.to(rowOneRef.current, {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          })
        }
        if (rowTwoRef.current) {
          gsap.fromTo(
            rowTwoRef.current,
            { xPercent: -50 },
            {
              xPercent: 0,
              duration: 32,
              ease: 'none',
              repeat: -1,
            }
          )
        }
      })
      return () => mm.revert()
    },
    { scope: scopeRef }
  )

  return (
    <section
      ref={scopeRef}
      aria-label="Technology stack"
      className="relative w-full overflow-hidden border-b border-black/[0.06] bg-[#FAFAFA] py-14 md:py-20 select-none"
    >
      <div className="mb-8 px-5 sm:px-6 lg:px-8 xl:px-10">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>CORE TECHNOLOGIES</span>
        </p>
      </div>

      <div className="space-y-4">
        <div className="overflow-hidden">
          <div
            ref={rowOneRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {[...ROW_ONE, ...ROW_ONE].map((tech, idx) => (
              <span key={`r1-${idx}`} className="inline-flex items-center gap-8 pr-8">
                <span className="font-display text-3xl font-bold tracking-tight text-ink/80 transition-colors hover:text-ink sm:text-4xl lg:text-5xl">
                  {tech}
                </span>
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={rowTwoRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {[...ROW_TWO, ...ROW_TWO].map((tech, idx) => (
              <span key={`r2-${idx}`} className="inline-flex items-center gap-8 pr-8">
                <span className="font-display text-3xl font-semibold tracking-tight text-ink/25 sm:text-4xl lg:text-5xl">
                  {tech}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-ink/20" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStackStrip
