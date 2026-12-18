'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { services } from '../../data/services'

const CARD_SURFACES = [
  'bg-[#0A0A0C]',
  'bg-[#111115]',
  'bg-[#15151A]',
  'bg-[#0D0D11]',
]

export function ServicesSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.service-stack-card')
        const items = gsap.utils.toArray('.service-stack-item')

        cards.forEach((card, index) => {
          const nextItem = items[index + 1]
          if (!nextItem) return

          gsap.fromTo(
            card,
            { scale: 1, y: 0 },
            {
              scale: 0.94,
              y: -8,
              ease: 'none',
              scrollTrigger: {
                trigger: nextItem,
                start: 'top 80%',
                end: 'top 22%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          )
        })

        gsap.from('.services-header-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-header',
            start: 'top 85%',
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
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 md:py-32 w-full px-5 sm:px-6 lg:px-8 xl:px-10 border-b border-black/[0.06] bg-[#FAFAFA]"
    >
      {/* Section Header */}
      <div className="services-header mb-14 md:mb-20 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="max-w-3xl">
          <span className="services-header-reveal inline-block rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-5">
            OUR <span className="text-ink">SERVICES</span>
          </span>
          <h2
            id="services-heading"
            className="services-header-reveal font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.05]"
          >
            End-to-end software solutions for{' '}
            <span className="text-accent-text">modern</span> business.
          </h2>
        </div>
      </div>

      {/* Minimal Sleek Black Vertical Stacking Cards (01-04) */}
      <div className="relative flex flex-col gap-6 md:gap-8 pb-6 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="service-stack-item sticky top-24 md:top-28"
            style={{ zIndex: index + 1 }}
          >
            <article
              className={`service-stack-card origin-top will-change-transform rounded-[28px] ${
                CARD_SURFACES[index % CARD_SURFACES.length]
              } text-white px-8 py-9 sm:px-12 sm:py-11 md:px-14 md:py-12 shadow-[0_24px_60px_rgba(0,0,0,0.18)] border border-white/[0.06]`}
            >
              <div className="flex items-start justify-between gap-8">
                <div className="max-w-xl">
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/75">
                    {service.summary}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.id)}`}
                      className="group inline-flex items-center gap-4 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
                    >
                      <span>Explore</span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:scale-105 group-hover:bg-accent">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>

                <span className="font-display text-lg sm:text-xl font-normal tracking-wider text-white/45 tabular-nums">
                  {service.number}
                </span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
