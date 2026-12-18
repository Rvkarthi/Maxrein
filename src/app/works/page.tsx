'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { getAllProjects, getProjectCategories } from '../../lib/projects'
import { ProjectCard } from '../../components/ui/ProjectCard'
import { MagneticButton } from '../../components/ui/MagneticButton'
import { gsap, Flip, ScrollTrigger, useGSAP } from '../../lib/gsap'

const PAGE_SIZE = 4

export default function WorksPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null)
  const hasFilteredRef = useRef(false)

  const allProjects = useMemo(() => getAllProjects(), [])
  const categories = useMemo(() => getProjectCategories(), [])

  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return allProjects
    return allProjects.filter((item) => item.category === activeCategory)
  }, [activeCategory, allProjects])

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  )

  const hasMore = visibleCount < filteredProjects.length

  const handleFilterChange = (category: string) => {
    if (category === activeCategory) return
    const q = gsap.utils.selector(containerRef)
    const cards = q('.work-card')
    if (cards.length > 0) {
      flipStateRef.current = Flip.getState(cards)
    }
    hasFilteredRef.current = true
    setActiveCategory(category)
    setVisibleCount(PAGE_SIZE)
  }

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE)
  }

  // Initial hero entrance & scroll reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.works-hero-anim', {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      })
      return () => mm.revert()
    },
    { scope: containerRef }
  )

  // GSAP Flip transition on filter change + refresh ScrollTrigger on load more
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      if (hasFilteredRef.current && flipStateRef.current) {
        const state = flipStateRef.current
        flipStateRef.current = null
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          Flip.from(state, {
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.04,
            onEnter: (els) =>
              gsap.fromTo(
                els,
                { opacity: 0, scale: 0.94, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' }
              ),
          })
        })
      }
      ScrollTrigger.refresh()
      return () => mm.revert()
    },
    { scope: containerRef, dependencies: [activeCategory, visibleCount] }
  )

  return (
    <div ref={containerRef} className="w-full bg-bg pt-32 pb-24 px-5 sm:px-6 lg:px-8 xl:px-10">
      {/* Editorial Header */}
      <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="works-hero-anim mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>OUR PROJECTS</span>
          </p>
          <h1 className="works-hero-anim font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Projects that <span className="text-accent-text">move</span> business.
          </h1>
          <p className="works-hero-anim mt-5 max-w-xl text-base leading-relaxed text-muted">
            Explore our latest web platforms, mobile apps, AI solutions, and design systems built for modern businesses.
          </p>
        </div>

        <div className="works-hero-anim flex flex-col items-start gap-4 lg:items-end">
          <span className="font-mono text-xs uppercase tracking-widest text-muted tabular-nums">
            Showing {visibleProjects.length} of {filteredProjects.length} projects
          </span>

          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(cat)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'border-accent bg-accent text-ink shadow-sm'
                      : 'border-border bg-white text-muted hover:border-ink/30 hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Staggered 2-Column Project Grid */}
      {visibleProjects.length > 0 ? (
        <div className="works-grid grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-10 lg:gap-x-14 md:gap-y-16">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index < 2}
              className={index % 2 === 1 ? 'md:mt-16 lg:mt-24' : ''}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-border bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            No projects found in this category.
          </p>
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-ink/20 bg-white px-7 py-3 text-sm font-semibold text-ink shadow-sm transition-colors duration-200 hover:border-ink hover:bg-[#FAFAFA]"
          >
            <span>Load More Projects</span>
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink">
              +{filteredProjects.length - visibleProjects.length}
            </span>
          </button>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-20 flex justify-center border-t border-black/[0.08] pt-16">
        <MagneticButton
          to="/contact"
          className="inline-flex items-center gap-3 rounded-full bg-ink py-2.5 pr-2.5 pl-7 text-sm font-semibold text-white"
        >
          <span>Start a Project</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink">
            <ArrowRight className="h-4 w-4" />
          </span>
        </MagneticButton>
      </div>
    </div>
  )
}
