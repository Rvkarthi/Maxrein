'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'

export function PageTransition({ children }) {
  const scopeRef = useRef(null)
  const curtainRef = useRef(null)
  const contentRef = useRef(null)
  const isFirstRender = useRef(true)
  const pathname = usePathname()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false
        if (curtainRef.current) {
          gsap.set(curtainRef.current, { scaleY: 0, opacity: 0 })
        }
        return
      }

      const curtain = curtainRef.current
      const content = contentRef.current
      if (!content) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          onComplete: () => {
            ScrollTrigger.refresh()
          },
        })

        if (curtain) {
          tl.fromTo(
            curtain,
            { scaleY: 1, opacity: 1 },
            {
              scaleY: 0,
              opacity: 0.9,
              duration: 0.5,
              ease: 'power3.inOut',
              transformOrigin: 'top center',
            }
          )
        }

        tl.fromTo(
          content,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '<0.15'
        )
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (curtain) gsap.set(curtain, { scaleY: 0, opacity: 0 })
        gsap.set(content, { opacity: 1, y: 0 })
        ScrollTrigger.refresh()
      })

      return () => mm.revert()
    },
    { scope: scopeRef, dependencies: [pathname] }
  )

  return (
    <div ref={scopeRef} className="relative">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 origin-top bg-surface will-change-transform"
        style={{ transform: 'scaleY(0)' }}
      />
      <div ref={contentRef} className="will-change-[opacity,transform]">
        {children}
      </div>
    </div>
  )
}

export default PageTransition
