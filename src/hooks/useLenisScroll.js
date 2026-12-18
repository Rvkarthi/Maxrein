'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'

/**
 * Initializes Lenis smooth scrolling and syncs it with GSAP ScrollTrigger.
 * @param {import('lenis').LenisOptions} [options]
 */
export function useLenisScroll(options = {}) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    let cancelled = false
    let lenis = null
    let updateLenis = null
    let idleId = null
    let timerId = null

    const init = () => {
      if (cancelled) return
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        ...options,
      })

      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)

      updateLenis = (time) => {
        lenis.raf(time * 1000)
      }

      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)
    }

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(init, { timeout: 1000 })
    } else {
      timerId = window.setTimeout(init, 300)
    }

    return () => {
      cancelled = true
      if (timerId !== null) window.clearTimeout(timerId)
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      if (updateLenis) gsap.ticker.remove(updateLenis)
      if (lenis) {
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
      }
      lenisRef.current = null
    }
  }, [])

  return lenisRef
}

export default useLenisScroll
