'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { gsap, ScrollTrigger } from '../../lib/gsap'

// Smooth wavy diagonal scribble sweeping from top-left to bottom-right across 1440x900
function buildDiagonalWavyScribblePath() {
  const steps = 220
  const sweeps = 7.5
  const points = []

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    // Progress from top-left (-0.15) to bottom-right (1.15)
    const progress = -0.15 + t * 1.3
    // Smooth back-and-forth perpendicular oscillation + subtle wavy ripple
    const wave = Math.sin(t * sweeps * Math.PI) * 0.72 + Math.sin(t * 24 * Math.PI) * 0.035

    // Map diagonal (progress) and perpendicular (wave) onto 1440x900
    const x = ((progress + wave * 0.65) * 1440).toFixed(1)
    const y = ((progress - wave * 0.65) * 900).toFixed(1)
    points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`)
  }

  return points.join(' ')
}

const HAND_DRAWN_SCRIBBLE_PATH = buildDiagonalWavyScribblePath()

export function PageTransition({ children }) {
  const overlayRef = useRef(null)
  const backdropRef = useRef(null)
  const primaryStrokeRef = useRef(null)
  const accentStrokeRef = useRef(null)
  const isTransitioningRef = useRef(false)
  const awaitingRevealRef = useRef(false)
  const activeTimelineRef = useRef(null)

  const pathname = usePathname()
  const router = useRouter()

  // Intercept internal link clicks so the scribble covers the previous page BEFORE navigating
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (isTransitioningRef.current) {
        e.preventDefault()
        return
      }

      const anchor = e.target?.closest?.('a[href]')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return
      }

      let targetUrl
      try {
        targetUrl = new URL(rawHref, window.location.origin)
      } catch {
        return
      }

      if (targetUrl.origin !== window.location.origin) return

      const currentPath = window.location.pathname
      const targetPath = targetUrl.pathname

      // Let same-page hash/query links behave normally
      if (targetPath === currentPath) return

      // Respect reduced motion
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      e.preventDefault()
      isTransitioningRef.current = true
      awaitingRevealRef.current = true

      const overlay = overlayRef.current
      const backdrop = backdropRef.current
      const primaryStroke = primaryStrokeRef.current
      const accentStroke = accentStrokeRef.current

      if (!overlay || !primaryStroke) {
        isTransitioningRef.current = false
        awaitingRevealRef.current = false
        router.push(targetUrl.pathname + targetUrl.search + targetUrl.hash)
        return
      }

      const primaryLen = primaryStroke.getTotalLength?.() || 14000
      const accentLen = accentStroke?.getTotalLength?.() || 14000

      activeTimelineRef.current?.kill()

      gsap.set(overlay, { autoAlpha: 1 })
      gsap.set(primaryStroke, {
        strokeDasharray: primaryLen,
        strokeDashoffset: primaryLen,
      })
      if (accentStroke) {
        gsap.set(accentStroke, {
          strokeDasharray: accentLen,
          strokeDashoffset: accentLen,
        })
      }
      if (backdrop) {
        gsap.set(backdrop, { opacity: 0 })
      }

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(targetUrl.pathname + targetUrl.search + targetUrl.hash)
        },
      })

      activeTimelineRef.current = tl

      // 1. Hand-drawn scribble sweeps across and covers the entire previous page
      tl.to(primaryStroke, {
        strokeDashoffset: 0,
        duration: 0.85,
        ease: 'sine.inOut',
      })

      if (accentStroke) {
        tl.to(
          accentStroke,
          {
            strokeDashoffset: 0,
            duration: 0.83,
            ease: 'sine.inOut',
          },
          '<0.02'
        )
      }

      if (backdrop) {
        tl.to(
          backdrop,
          {
            opacity: 1,
            duration: 0.25,
            ease: 'power1.inOut',
          },
          '-=0.25'
        )
      }
    }

    document.addEventListener('click', handleDocumentClick, true)
    return () => {
      document.removeEventListener('click', handleDocumentClick, true)
    }
  }, [router])

  // Once the new route has rendered behind the scribble, wipe the scribble away
  useEffect(() => {
    window.scrollTo(0, 0)

    if (!awaitingRevealRef.current) return
    awaitingRevealRef.current = false

    const overlay = overlayRef.current
    const backdrop = backdropRef.current
    const primaryStroke = primaryStrokeRef.current
    const accentStroke = accentStrokeRef.current

    if (!overlay || !primaryStroke) {
      isTransitioningRef.current = false
      return
    }

    const primaryLen = primaryStroke.getTotalLength?.() || 14000
    const accentLen = accentStroke?.getTotalLength?.() || 14000

    activeTimelineRef.current?.kill()

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { autoAlpha: 0 })
        isTransitioningRef.current = false
        ScrollTrigger.refresh()
      },
    })

    activeTimelineRef.current = tl

    // Brief hold so the new page is painted underneath, then wipe scribble off
    tl.to({}, { duration: 0.1 })

    if (backdrop) {
      tl.to(backdrop, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      })
    }

    tl.to(
      primaryStroke,
      {
        strokeDashoffset: -primaryLen,
        duration: 0.85,
        ease: 'sine.inOut',
      },
      '<'
    )

    if (accentStroke) {
      tl.to(
        accentStroke,
        {
          strokeDashoffset: -accentLen,
          duration: 0.82,
          ease: 'sine.inOut',
        },
        '<0.03'
      )
    }
  }, [pathname])

  return (
    <div className="relative">
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] opacity-0"
      >
        <div
          ref={backdropRef}
          className="absolute inset-0 bg-accent opacity-0"
        />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="relative h-full w-full"
        >
          <path
            ref={primaryStrokeRef}
            d={HAND_DRAWN_SCRIBBLE_PATH}
            fill="none"
            stroke="#C4F82A"
            strokeWidth="360"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={accentStrokeRef}
            d={HAND_DRAWN_SCRIBBLE_PATH}
            fill="none"
            stroke="#4D7C0F"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.25"
          />
        </svg>
      </div>
      <div>{children}</div>
    </div>
  )
}

export default PageTransition
