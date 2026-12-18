'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { gsap, Flip, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { products, productCategories } from '../../data/products'

const PREVIEW_IMAGES = [
  '/media/products-dashboard.webp',
  '/media/work-atrium.webp',
  '/media/wave-ribbons.webp',
  '/hero-animation-webp-frames/ezgif-frame-001.webp',
]

function cleanProductName(name = '') {
  return name.replace(/^\[Placeholder Product\]\s*/i, '')
}

export function ProductsSection() {
  const sectionRef = useRef(null)
  const previewImgRef = useRef(null)
  const stageParallaxRef = useRef(null)
  const flipStateRef = useRef(null)

  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const safeIndex = activeIndex % Math.max(1, filteredProducts.length)
  const currentProduct = filteredProducts[safeIndex] || products[0]
  const globalIndex = Math.max(
    0,
    products.findIndex((p) => p.id === currentProduct.id)
  )
  const previewSrc = PREVIEW_IMAGES[globalIndex % PREVIEW_IMAGES.length]

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return
    const q = gsap.utils.selector(sectionRef)
    const rows = q('.product-index-row')
    if (rows.length > 0) {
      flipStateRef.current = Flip.getState(rows)
    }
    setActiveCategory(category)
    setActiveIndex(0)
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Flip animation on category filter
      if (flipStateRef.current) {
        const state = flipStateRef.current
        flipStateRef.current = null
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          Flip.from(state, {
            duration: 0.45,
            ease: 'power3.out',
            stagger: 0.03,
            onEnter: (els) =>
              gsap.fromTo(
                els,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
              ),
          })
        })
      }

      // Live preview crossfade + zoom settle on switch
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (previewImgRef.current) {
          gsap.fromTo(
            previewImgRef.current,
            { opacity: 0.25, scale: 1.06 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.55,
              ease: 'power3.out',
              overwrite: 'auto',
            }
          )
        }
      })

      ScrollTrigger.refresh()
      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [activeCategory, safeIndex] }
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (stageParallaxRef.current) {
          gsap.fromTo(
            stageParallaxRef.current,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          )
        }
      })
      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-labelledby="products-heading"
      className="relative w-full border-b border-black/[0.06] bg-white py-24 md:py-32 px-5 sm:px-6 lg:px-8 xl:px-10"
    >
      {/* Header + Filter Pills */}
      <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>
              OUR &nbsp; <span className="text-accent-text">PRODUCTS</span>
            </span>
          </p>
          <h2
            id="products-heading"
            className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Powerful products for{' '}
            <span className="text-accent-text">every</span> need.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap gap-2"
        >
          {productCategories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'border-accent bg-accent text-ink shadow-sm'
                    : 'border-border bg-white text-muted hover:border-ink/30 hover:text-ink'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Split-Stage Interactive Index (Desktop 45/55) */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Kinetic Product Index */}
        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] lg:col-span-5">
          {filteredProducts.map((product, idx) => {
            const isActive = idx === safeIndex
            const displayName = cleanProductName(product.name)
            const mobileImgIndex = Math.max(
              0,
              products.findIndex((p) => p.id === product.id)
            )
            const mobileSrc = PREVIEW_IMAGES[mobileImgIndex % PREVIEW_IMAGES.length]

            return (
              <div
                key={product.id}
                data-flip-id={product.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className="product-index-row relative"
              >
                {/* Animated active lime progress bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent transition-transform duration-300 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums transition-colors duration-200 ${
                        isActive ? 'text-accent-text' : 'text-muted'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span
                      className={`font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-3xl ${
                        isActive
                          ? 'translate-x-1 text-ink'
                          : 'text-ink/55 group-hover:translate-x-1 group-hover:text-ink'
                      }`}
                    >
                      {displayName}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                      isActive
                        ? 'border-accent bg-accent/25 text-ink'
                        : 'border-border bg-bg text-muted'
                    }`}
                  >
                    {product.category}
                  </span>
                </button>

                {/* Inline expandable tagline (always on active) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isActive
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-6 pl-9 sm:pl-11">
                      <p className="max-w-md text-sm leading-relaxed text-muted">
                        {product.tagline}
                      </p>

                      {/* Mobile inline preview image */}
                      <div className="mt-4 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F7F7F5] lg:hidden">
                        <img
                          src={mobileSrc}
                          alt={displayName}
                          width={1200}
                          height={800}
                          loading="lazy"
                          className="h-52 w-full object-cover"
                        />
                      </div>

                      <Link
                        href="/products"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-accent-text lg:hidden"
                      >
                        <span>Explore Product</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right: Sticky Live Preview Stage (Desktop) */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
          <div
            ref={stageParallaxRef}
            className="relative overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#F7F7F5] shadow-[0_24px_70px_rgba(17,17,19,0.07)] will-change-transform"
          >
            <div className="relative h-[460px] w-full overflow-hidden xl:h-[520px]">
              <img
                ref={previewImgRef}
                key={previewSrc}
                src={previewSrc}
                alt={cleanProductName(currentProduct.name)}
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              />

              {/* Floating bottom caption bar inside the stage */}
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-6">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                      {currentProduct.category}
                    </span>
                    <span className="font-mono text-xs font-medium text-white/85 tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredProducts.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {cleanProductName(currentProduct.name)}
                  </h3>
                </div>

                <Link
                  href="/products"
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white py-2 pr-2 pl-5 text-xs font-semibold text-ink shadow-md transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span>Explore Product</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
