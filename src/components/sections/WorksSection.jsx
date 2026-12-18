'use client'

import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { getFeaturedProjects } from '../../lib/projects'
import { ProjectCard } from '../ui/ProjectCard'
import { MagneticButton } from '../ui/MagneticButton'

export function WorksSection() {
  const sectionRef = useRef(null)
  const featuredProjects = getFeaturedProjects(4)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.works-header-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        })

        const cards = gsap.utils.toArray('.work-card')
        cards.forEach((card) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          })

          const parallaxMedia = card.querySelector('.work-card-parallax')
          if (parallaxMedia) {
            gsap.fromTo(
              parallaxMedia,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              }
            )
          }
        })

        gsap.from('.works-cta-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.works-cta-reveal',
            start: 'top 90%',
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
      id="works"
      aria-labelledby="works-heading"
      className="relative w-full border-b border-black/[0.06] bg-[#FAFAFA] py-24 md:py-32 px-5 sm:px-6 lg:px-8 xl:px-10"
    >
      {/* Header */}
      <div className="mb-14 flex flex-col gap-6 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="works-header-reveal mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>SELECTED WORK</span>
          </p>
          <h2
            id="works-heading"
            className="works-header-reveal font-display text-4xl font-bold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Selected <span className="text-accent-text">work.</span>
          </h2>
        </div>

        <p className="works-header-reveal max-w-sm text-sm leading-relaxed text-muted md:text-base">
          Crafted digital products, web platforms, and intelligent software engineered for growth.
        </p>
      </div>

      {/* Staggered Asymmetric 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-10 lg:gap-x-14 md:gap-y-16">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            priority={index < 2}
            className={index % 2 === 1 ? 'md:mt-20 lg:mt-24' : ''}
          />
        ))}
      </div>

      {/* Centered More Projects CTA */}
      <div className="works-cta-reveal mt-16 flex justify-center md:mt-24">
        <MagneticButton
          to="/works"
          className="inline-flex items-center gap-3 rounded-full border border-ink bg-ink py-2.5 pr-2.5 pl-7 font-display text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:scale-[1.03]"
        >
          <span>More Projects</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </MagneticButton>
      </div>
    </section>
  )
}

export default WorksSection
