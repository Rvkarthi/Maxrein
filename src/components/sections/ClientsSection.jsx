'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { clientTestimonials } from '../../data/clients'

const CARD_TONES = {
  mint: 'bg-[#E6F5F3]',
  lavender: 'bg-[#F1F1F8]',
  lime: 'bg-[#EFF8DA]',
}

// Explicit desktop fan bouquet coordinates (also applied as CSS fallback so cards never collapse into a pile)
const FAN_POSITIONS = [
  { x: -330, y: -20, rotate: -9, z: 2 },   // far left
  { x: 0, y: -135, rotate: -1, z: 1 },     // top center
  { x: 330, y: -15, rotate: 9, z: 2 },     // far right
  { x: -175, y: 120, rotate: -11, z: 4 },  // bottom left front
  { x: 185, y: 112, rotate: 8, z: 3 },     // bottom right front
]

export function ClientsSection() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.readyState === 'complete') {
      refresh()
    } else {
      window.addEventListener('load', refresh, { once: true })
    }
    return () => window.removeEventListener('load', refresh)
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = cardRefs.current.filter(Boolean)

        gsap.from('.clients-title-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        })

        // Always lock base fanned coordinates first, then subtly animate outward on scroll
        cards.forEach((card, i) => {
          const target = FAN_POSITIONS[i % FAN_POSITIONS.length]
          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x: target.x,
            y: target.y,
            rotation: target.rotate,
            opacity: 1,
          })

          gsap.from(card, {
            x: target.x * 0.45,
            y: target.y * 0.45 + 50,
            rotation: target.rotate * 0.25,
            scale: 0.92,
            duration: 0.9,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: '.fan-deck-stage',
              start: 'top 85%',
              end: 'center 48%',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          })
        })
      })

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.mobile-quote-card', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.mobile-deck-grid',
            start: 'top 85%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const handleEnter = (idx, id) => {
    setActiveId(id)
    const card = cardRefs.current[idx]
    if (!card) return
    const base = FAN_POSITIONS[idx % FAN_POSITIONS.length]
    gsap.to(card, {
      x: base.x,
      y: base.y - 18,
      rotation: 0,
      scale: 1.06,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  const handleLeave = (idx) => {
    setActiveId(null)
    const card = cardRefs.current[idx]
    if (!card) return
    const base = FAN_POSITIONS[idx % FAN_POSITIONS.length]
    gsap.to(card, {
      x: base.x,
      y: base.y,
      rotation: base.rotate,
      scale: 1,
      duration: 0.42,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="clients-heading"
      className="relative w-full overflow-hidden border-b border-black/[0.06] bg-white py-24 md:py-32"
    >
      <div className="w-full px-5 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-12 text-center md:mb-16">
          <h2
            id="clients-heading"
            className="clients-title-reveal font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Trusted by our clients
          </h2>
        </div>

        {/* Desktop: Fanned Deck with guaranteed CSS fallback positions */}
        <div className="fan-deck-stage relative mx-auto hidden h-[640px] w-full max-w-[1280px] lg:block">
          {clientTestimonials.map((item, idx) => {
            const isActive = activeId === item.id
            const pos = FAN_POSITIONS[idx % FAN_POSITIONS.length]
            const toneClass = CARD_TONES[item.tone] || CARD_TONES.mint

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                onMouseEnter={() => handleEnter(idx, item.id)}
                onMouseLeave={() => handleLeave(idx)}
                style={{
                  zIndex: isActive ? 40 : pos.z,
                  transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) rotate(${pos.rotate}deg)`,
                }}
                className={`fan-quote-card absolute top-1/2 left-1/2 w-[310px] xl:w-[340px] cursor-pointer rounded-2xl ${toneClass} p-8 border border-white/80 transition-shadow duration-300 will-change-transform ${
                  isActive
                    ? 'shadow-[0_30px_70px_rgba(17,17,19,0.18)]'
                    : 'shadow-[0_18px_45px_rgba(17,17,19,0.08)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block font-serif text-5xl leading-none text-ink/15 select-none"
                >
                  &ldquo;
                </span>

                <p className="text-[14px] leading-relaxed font-medium text-ink/85">
                  {item.quote}
                </p>

                <div className="mt-8 border-t border-ink/10 pt-4">
                  <p className="font-display text-sm font-bold text-ink">
                    {item.company}
                  </p>
                  <p className="text-xs text-muted">{item.author}</p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Mobile / Tablet */}
        <div className="mobile-deck-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {clientTestimonials.map((item, idx) => {
            const toneClass = CARD_TONES[item.tone] || CARD_TONES.mint
            return (
              <article
                key={item.id}
                className={`mobile-quote-card rounded-2xl ${toneClass} p-6 shadow-sm border border-black/[0.04] ${
                  idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mb-3 block font-serif text-4xl leading-none text-ink/15 select-none"
                >
                  &ldquo;
                </span>
                <p className="text-sm leading-relaxed font-medium text-ink/85">
                  {item.quote}
                </p>
                <div className="mt-6 border-t border-ink/10 pt-3">
                  <p className="font-display text-sm font-bold text-ink">
                    {item.company}
                  </p>
                  <p className="text-xs text-muted">{item.author}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ClientsSection
