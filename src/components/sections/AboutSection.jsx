'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'

export function AboutSection() {
  const containerRef = useRef(null)
  const cardRef = useRef(null)
  const shimmerRef = useRef(null)
  const eyebrowLineRef = useRef(null)
  const headlineRef = useRef(null)
  const paragraphRef = useRef(null)
  const ctaRef = useRef(null)
  const imageRef = useRef(null)
  const beamRef = useRef(null)
  const mouseGroupRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      let paragraphSplit = null
      let headlineSplit = null

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 0. Card scale-up morph entrance from Hero -> About
        if (cardRef.current) {
          gsap.fromTo(
            cardRef.current,
            { scale: 0.91, y: 48, opacity: 1 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 92%',
                end: 'top 24%',
                scrub: 0.75,
              },
            }
          )
        }

        // Top-edge lime shimmer sweep
        if (shimmerRef.current) {
          gsap.fromTo(
            shimmerRef.current,
            { xPercent: -120, opacity: 0 },
            {
              xPercent: 220,
              opacity: 1,
              duration: 1.4,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 62%',
                once: true,
              },
            }
          )
        }

        // 1. Eyebrow divider line draw
        if (eyebrowLineRef.current) {
          gsap.fromTo(
            eyebrowLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: 'power3.out',
              transformOrigin: 'left center',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 78%',
                once: true,
              },
            }
          )
        }

        // 2. Kinetic masked headline reveal
        if (headlineRef.current) {
          headlineSplit = SplitText.create(headlineRef.current, {
            type: 'lines',
            mask: 'lines',
          })

          gsap.from(headlineSplit.lines, {
            yPercent: 105,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 82%',
              once: true,
            },
          })
        }

        // 3. Refined word-by-word scroll scrub highlight
        if (paragraphRef.current) {
          paragraphSplit = SplitText.create(paragraphRef.current, {
            type: 'words',
            aria: 'none',
          })

          gsap.set(paragraphSplit.words, { opacity: 0.75 })

          gsap.to(paragraphSplit.words, {
            opacity: 1,
            stagger: 0.055,
            ease: 'none',
            scrollTrigger: {
              trigger: paragraphRef.current,
              start: 'top 82%',
              end: 'bottom 52%',
              scrub: 0.5,
            },
          })
        }

        // 4. CTA smooth entrance
        if (ctaRef.current) {
          gsap.from(ctaRef.current, {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 90%',
              once: true,
            },
          })
        }

        // 5. Marble bust depth parallax + live neon lime light-slice sweep
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { yPercent: 8, scale: 1.06 },
            {
              yPercent: -4,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          )
        }

        if (beamRef.current) {
          gsap.fromTo(
            beamRef.current,
            { xPercent: -90, opacity: 0.2 },
            {
              xPercent: 45,
              opacity: 0.42,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          )
        }
      })

      // 6. Desktop-only interactive mouse parallax on marble bust
      mm.add('(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const card = cardRef.current
        const target = mouseGroupRef.current
        if (!card || !target) return

        const xTo = gsap.quickTo(target, 'x', { duration: 0.65, ease: 'power3.out' })
        const yTo = gsap.quickTo(target, 'y', { duration: 0.65, ease: 'power3.out' })

        const onMove = (e) => {
          const rect = card.getBoundingClientRect()
          const relX = (e.clientX - rect.left) / rect.width - 0.5
          const relY = (e.clientY - rect.top) / rect.height - 0.5
          xTo(relX * 26)
          yTo(relY * 18)
        }

        const onLeave = () => {
          xTo(0)
          yTo(0)
        }

        card.addEventListener('pointermove', onMove)
        card.addEventListener('pointerleave', onLeave)

        return () => {
          card.removeEventListener('pointermove', onMove)
          card.removeEventListener('pointerleave', onLeave)
        }
      })

      return () => {
        paragraphSplit?.revert()
        headlineSplit?.revert()
        mm.revert()
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="relative bg-white py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-10"
    >
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-black/[0.07] bg-[#F7F7F5] py-16 md:py-24 lg:py-28 lg:min-h-[640px] flex items-center will-change-transform"
      >
        {/* Subtle top-edge lime shimmer sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-px overflow-hidden z-20"
        >
          <div
            ref={shimmerRef}
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#C4F82A] to-transparent will-change-transform"
          />
        </div>

        {/* Seamless masked marble bust PNG with mouse-reactive parallax wrapper */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[64%] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
          }}
        >
          <div ref={mouseGroupRef} className="relative h-full w-full will-change-transform">
            <img
              ref={imageRef}
              src="/media/about-bust.webp"
              alt="Classical marble bust with neon lime-green light slice"
              width={1024}
              height={1024}
              loading="lazy"
              className="h-full w-full object-contain object-right-bottom will-change-transform select-none pt-6"
            />

            {/* Live animated translucent neon lime light-slice beam */}
            <div
              ref={beamRef}
              className="pointer-events-none absolute inset-y-0 right-[22%] w-16 bg-gradient-to-r from-transparent via-[#C4F82A]/55 to-transparent blur-[2px] mix-blend-multiply will-change-transform"
            />
          </div>
        </div>

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 px-7 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                ABOUT
              </span>
              <span
                ref={eyebrowLineRef}
                className="h-px w-12 origin-left bg-ink/25 will-change-transform"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text">
                MAXREIN
              </span>
            </div>

            <h2
              ref={headlineRef}
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              Turning ideas
              <br />
              into <span className="text-accent-text">powerful</span>
              <br />
              digital solutions.
            </h2>

            <p
              ref={paragraphRef}
              className="mt-7 max-w-lg text-base leading-relaxed text-ink/85 md:text-lg md:leading-relaxed"
            >
              We&apos;re a creative technology studio focused on building scalable
              software, intuitive products and meaningful digital experiences.
            </p>

            <div ref={ctaRef} className="mt-9">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full border border-border bg-white py-1.5 pr-1.5 pl-5 text-sm font-semibold text-ink shadow-sm transition-transform duration-300 hover:scale-[1.02]"
              >
                <span>Explore Our Story</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile/Tablet image fallback */}
          <div className="lg:hidden overflow-hidden rounded-2xl">
            <img
              src="/media/about-bust.webp"
              alt="Classical marble bust with neon lime-green light slice"
              width={1024}
              height={1024}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
