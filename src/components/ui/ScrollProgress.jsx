'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'

const RING_RADIUS = 18
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function ScrollProgress() {
  const scopeRef = useRef(null)
  const barRef = useRef(null)
  const ringRef = useRef(null)
  const [showButton, setShowButton] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = ScrollTrigger.create({
          start: 'top top',
          end: 'max',
          onUpdate: (self) => {
            const p = self.progress
            if (barRef.current) {
              gsap.set(barRef.current, { scaleX: p })
            }
            if (ringRef.current) {
              ringRef.current.style.strokeDashoffset = String(
                RING_CIRCUMFERENCE * (1 - p)
              )
            }
            setShowButton(self.scroll() > 420)
          },
        })
        return () => trigger.kill()
      })
      return () => mm.revert()
    },
    { scope: scopeRef }
  )

  useEffect(() => {
    if (ringRef.current) {
      ringRef.current.style.strokeDasharray = String(RING_CIRCUMFERENCE)
      ringRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div ref={scopeRef}>
      {/* Top 2px lime scroll progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-[#C4F82A] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Floating circular back-to-top button with SVG progress ring */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed right-5 bottom-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#111113] text-white shadow-lg transition-all duration-300 hover:scale-105 ${
          showButton
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg
          viewBox="0 0 44 44"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2"
          />
          <circle
            ref={ringRef}
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="#C4F82A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export default ScrollProgress
