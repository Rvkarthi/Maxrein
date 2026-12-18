'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { gsap, useGSAP } from '../../lib/gsap'

export function MagneticButton({
  children,
  className = '',
  strength = 0.35,
  to = undefined,
  href = undefined,
  type = 'button',
  onClick = undefined,
  ...rest
}) {
  const buttonRef = useRef(null)
  const contentRef = useRef(null)

  useGSAP(
    () => {
      const el = buttonRef.current
      const inner = contentRef.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const handleMove = (e) => {
          const rect = el.getBoundingClientRect()
          const relX = e.clientX - (rect.left + rect.width / 2)
          const relY = e.clientY - (rect.top + rect.height / 2)

          gsap.to(el, {
            x: relX * strength,
            y: relY * strength,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto',
          })

          if (inner) {
            gsap.to(inner, {
              x: relX * (strength * 0.45),
              y: relY * (strength * 0.45),
              duration: 0.4,
              ease: 'power3.out',
              overwrite: 'auto',
            })
          }
        }

        const handleLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: 'elastic.out(1, 0.45)',
            overwrite: 'auto',
          })
          if (inner) {
            gsap.to(inner, {
              x: 0,
              y: 0,
              duration: 0.65,
              ease: 'elastic.out(1, 0.45)',
              overwrite: 'auto',
            })
          }
        }

        el.addEventListener('pointermove', handleMove)
        el.addEventListener('pointerleave', handleLeave)

        return () => {
          el.removeEventListener('pointermove', handleMove)
          el.removeEventListener('pointerleave', handleLeave)
        }
      })

      return () => mm.revert()
    },
    { scope: buttonRef, dependencies: [strength] }
  )

  const baseClasses = `relative inline-flex items-center justify-center will-change-transform ${className}`
  const targetHref = href || to

  if (to) {
    return (
      <Link
        ref={buttonRef}
        href={to}
        onClick={onClick}
        data-cursor="magnetic"
        className={baseClasses}
        {...rest}
      >
        <span ref={contentRef} className="inline-flex items-center justify-center gap-2 will-change-transform">
          {children}
        </span>
      </Link>
    )
  }

  if (targetHref) {
    return (
      <a
        ref={buttonRef}
        href={targetHref}
        onClick={onClick}
        data-cursor="magnetic"
        className={baseClasses}
        {...rest}
      >
        <span ref={contentRef} className="inline-flex items-center justify-center gap-2 will-change-transform">
          {children}
        </span>
      </a>
    )
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      data-cursor="magnetic"
      className={baseClasses}
      {...rest}
    >
      <span ref={contentRef} className="inline-flex items-center justify-center gap-2 will-change-transform">
        {children}
      </span>
    </button>
  )
}

export default MagneticButton
