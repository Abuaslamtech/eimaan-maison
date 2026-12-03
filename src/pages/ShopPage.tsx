import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { PRODUCTS, type Product } from '../data/products'
import { useRouter } from '../lib/router'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'

type CategoryFilter = 'all' | Product['category']

const ALL_CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'fragrance', label: 'Fragrance' },
  { id: 'gifting', label: 'Gifting' },
]

const CATEGORIES = ALL_CATEGORIES.filter(
  c => c.id === 'all' || PRODUCTS.some(p => p.category === c.id)
)

function parseCategory(search: string): CategoryFilter {
  const params = new URLSearchParams(search)
  const raw = params.get('category')
  if (raw && CATEGORIES.some(c => c.id === raw)) {
    return raw as CategoryFilter
  }
  return 'all'
}

export default function ShopPage() {
  const { search, navigate } = useRouter()
  const [category, setCategory] = useState<CategoryFilter>(() => parseCategory(search))
  const [query, setQuery] = useState('')

  useEffect(() => {
    setCategory(parseCategory(search))
  }, [search])

  const selectCategory = (next: CategoryFilter) => {
    setCategory(next)
    navigate(next === 'all' ? '/shop' : `/shop?category=${next}`)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter(p => {
      if (category !== 'all' && p.category !== category) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (p.desc?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [category, query])

  return (
    <section
      className="pt-28 pb-20 min-h-screen"
      style={{
        background:
          'linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 50%, var(--noir-900) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          as="h1"
          eyebrow="The Collection"
          title={
            <>
              Shop <span className="text-gold-gradient italic">All Products</span>
            </>
          }
          intro="Thoughtfully formulated body care and concentrated alcohol-free perfume oils, ready for nationwide delivery or Katsina pickup."
          className="mb-10"
        />

        {/* Filters + Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map(cat => {
              const active = category === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(cat.id)}
                  className={`min-h-11 px-5 py-2 font-body text-xs tracking-widest uppercase transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                    active
                      ? 'bg-gold-400 text-noir-900 font-medium'
                      : 'border border-gold-400/25 text-cream-100/80 hover:border-gold-400/50 hover:text-gold-300'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <Search
              size={16}
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold-400/70 pointer-events-none"
            />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search skincare or scents..."
              className="w-full min-h-11 pl-10 pr-10 py-2.5 bg-noir-800/80 border border-gold-400/25 text-sm font-body text-cream-100 placeholder:text-cream-100/45 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-cream-100/60 hover:text-gold-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.item_id} product={product} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center max-w-md mx-auto">
            <p className="font-display text-2xl text-cream-100 mb-2">No products found</p>
            <p className="font-body text-sm text-cream-100/75 mb-6">
              Try a different category or clear your search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                selectCategory('all')
                setQuery('')
              }}
              className="btn-ghost"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
