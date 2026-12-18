'use client'

import { useMemo, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, Flip, useGSAP } from '../../lib/gsap'
import { products, productCategories } from '../../data/products'
import { MagneticButton } from '../../components/ui/MagneticButton'

export default function ProductsPage() {
  const scopeRef = useRef(null)
  const flipStateRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const handleFilter = (category) => {
    if (category === activeCategory) return
    const q = gsap.utils.selector(scopeRef)
    const cards = q('.catalog-card')
    if (cards.length) flipStateRef.current = Flip.getState(cards)
    setActiveCategory(category)
  }

  useGSAP(
    () => {
      if (!flipStateRef.current) return
      const state = flipStateRef.current
      flipStateRef.current = null
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        Flip.from(state, { duration: 0.5, ease: 'power3.out', stagger: 0.04 })
      })
      return () => mm.revert()
    },
    { scope: scopeRef, dependencies: [activeCategory] }
  )

  return (
    <div ref={scopeRef} className="bg-bg pt-32 pb-24 w-full px-6 sm:px-10 lg:px-14 xl:px-20">
      <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            OUR &nbsp; <span className="text-accent-text">PRODUCTS</span>
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Powerful products for <span className="text-accent-text">every</span> need.
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {productCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-accent text-ink border-accent'
                  : 'bg-white text-muted border-border hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((product) => (
          <article
            key={product.id}
            data-flip-id={product.id}
            className="catalog-card overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
          >
            <div className="relative h-64 overflow-hidden bg-surface-elevated">
              <img
                src="/media/products-dashboard.webp"
                alt={product.name}
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-md">
                {product.category}
              </span>
            </div>
            <div className="p-7">
              <h2 className="font-display text-2xl font-bold text-ink">{product.name}</h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">{product.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 text-center">
        <MagneticButton
          to="/contact"
          className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white"
        >
          <span>Discuss a Custom Product</span>
          <ArrowRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  )
}
