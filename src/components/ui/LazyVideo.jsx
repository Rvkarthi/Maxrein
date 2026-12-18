'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'

/**
 * Lazy-loaded video component with IntersectionObserver and ScrollTrigger.refresh().
 * Falls back to a GPU-animated poster image when src is falsy.
 */
export function LazyVideo({
  src,
  poster,
  className = '',
  isPlaying = false,
  alt = 'Project showcase visual',
  ...rest
}) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const posterRef = useRef(null)
  const [loadedSrc, setLoadedSrc] = useState(null)

  useEffect(() => {
    if (!src) {
      setLoadedSrc(null)
      return undefined
    }

    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLoadedSrc(src)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLoadedSrc(src)
            observer.disconnect()
            break
          }
        }
      },
      { rootMargin: '200px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [src])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !loadedSrc) return

    if (isPlaying) {
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {})
      }
    } else {
      video.pause()
    }
  }, [isPlaying, loadedSrc])

  useGSAP(
    () => {
      if (src || !posterRef.current) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(posterRef.current, {
          scale: isPlaying ? 1.06 : 1,
          duration: 0.7,
          ease: 'power3.out',
          overwrite: 'auto',
        })
      })

      return () => mm.revert()
    },
    { scope: containerRef, dependencies: [isPlaying, src] }
  )

  const handleLoadedData = () => {
    ScrollTrigger.refresh()
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-surface ${className}`} {...rest}>
      {src ? (
        <video
          ref={videoRef}
          src={loadedSrc || undefined}
          poster={poster}
          muted
          playsInline
          loop
          preload="none"
          onLoadedData={handleLoadedData}
          className="h-full w-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <img
          ref={posterRef}
          src={poster}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
    </div>
  )
}

export default LazyVideo
