'use client'

import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { faqItems } from '../../data/faq'

export function FaqSection() {
  const containerRef = useRef(null)
  const [openId, setOpenId] = useState(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-faq-header]', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        })

        gsap.from('[data-faq-row]', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-faq-list]',
            start: 'top 82%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: containerRef }
  )

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }

  return (
    <section
      ref={containerRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip bg-[#0B0B0D] py-24 text-white md:py-32 lg:py-36"
    >
      <div className="w-full px-5 sm:px-6 lg:px-8 xl:px-10">
        {/* Top Row: Eyebrow + Headline + Subtitle */}
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-20 lg:mb-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div
              data-faq-header
              className="mb-6 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#C4F82A]"
              />
              <span>Insights &amp; FAQ</span>
            </div>

            <h2
              id="faq-heading"
              data-faq-header
              className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]"
            >
              Got questions?
              <br />
              We&apos;ve got <span className="text-[#C4F82A]">answers.</span>
            </h2>
          </div>

          <div
            data-faq-header
            className="lg:col-span-4 lg:flex lg:justify-end"
          >
            <p className="max-w-sm text-base leading-relaxed text-white/60 sm:text-[1.0625rem]">
              Clear answers on how we scope, design, build, and ship digital
              products—from early prototypes to production launches.
            </p>
          </div>
        </div>

        {/* Full-Width Minimal Hairline-Divided Accordion */}
        <div
          data-faq-list
          className="divide-y divide-white/12 border-y border-white/12"
        >
          {faqItems.map((item, index) => {
            const isOpen = openId === item.id
            const buttonId = `faq-btn-${item.id}`
            const panelId = `faq-panel-${item.id}`
            const formattedIndex = String(index + 1).padStart(2, '0')

            return (
              <div key={item.id} data-faq-row>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0D] sm:gap-8 md:py-8 lg:py-9"
                >
                  <span className="grid min-w-0 flex-1 grid-cols-[1.75rem_1fr] items-baseline gap-4 sm:grid-cols-[2.25rem_1fr] sm:gap-8 lg:grid-cols-[2.75rem_1fr] lg:gap-12">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums tracking-[0.12em] transition-colors duration-300 sm:text-sm ${
                        isOpen
                          ? 'text-[#C4F82A]'
                          : 'text-white/40 group-hover:text-white/70'
                      }`}
                    >
                      {formattedIndex}
                    </span>

                    <span className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-white transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-2xl lg:text-[1.75rem]">
                      {item.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out sm:h-12 sm:w-12 ${
                      isOpen
                        ? 'border-[#C4F82A] bg-[#C4F82A] text-[#0B0B0D]'
                        : 'border-white/20 bg-transparent text-white group-hover:border-white/50'
                    }`}
                  >
                    <Plus
                      strokeWidth={1.75}
                      className={`h-5 w-5 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  onTransitionEnd={(e) => {
                    if (e.propertyName === 'grid-template-rows') {
                      ScrollTrigger.refresh()
                    }
                  }}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-[1.75rem_1fr] gap-4 pb-7 pr-14 sm:grid-cols-[2.25rem_1fr] sm:gap-8 sm:pb-8 sm:pr-20 md:pb-9 lg:grid-cols-[2.75rem_1fr] lg:gap-12">
                      <span aria-hidden="true" />
                      <p className="max-w-3xl text-base leading-relaxed text-white/60 sm:text-[1.0625rem]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
