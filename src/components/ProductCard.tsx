import { useEffect, useState } from 'react'
import { Check, MessageCircle, ShoppingBag } from 'lucide-react'
import type { Product } from '../data/products'
import { useCart } from '../lib/cart'
import { waLink } from '../lib/contact'
import { formatPrice } from '../lib/format'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const badge = product.tag ?? product.type
  const inStock = product.availability === 'in_stock'
  const message =
    product.category === 'fragrance'
      ? `Hi Eimaan Maison, I'd like to order ${product.name} perfume oil (${formatPrice(product.price)}).`
      : `Hi Eimaan Maison, I'd like to order ${product.name} (${formatPrice(product.price)}).`

  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 1500)
    return () => window.clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    if (!inStock) return
    add(product.item_id, 1)
    setAdded(true)
  }

  return (
    <article className="glass-card group relative overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-gold-400/30 hover:shadow-[0_12px_40px_rgba(212,168,67,0.09)] flex flex-col">
      {/* Product image */}
      <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[3/4] shrink-0 bg-noir-800">
        <img
          src={product.img}
          alt={product.name}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {badge && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <span className="inline-block font-body text-[10px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.15em] uppercase text-gold-300 border border-gold-400/40 bg-noir-900/90 backdrop-blur-sm px-2 py-0.5 sm:px-2.5 sm:py-1">
              {badge}
            </span>
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-noir-900/60 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-200 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-6 flex flex-col flex-1">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 mb-1.5 sm:mb-2">
          <h3 className="font-display text-base sm:text-xl text-cream-100 leading-snug">{product.name}</h3>
          <span className="font-display text-sm sm:text-lg font-medium text-gold-300 shrink-0">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="font-body text-xs sm:text-sm text-cream-100/80 leading-relaxed mb-3.5 sm:mb-6 flex-1 line-clamp-2 sm:line-clamp-none">
          {product.desc}
        </p>

        <div className="flex flex-col gap-1 sm:gap-2">
          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            className={`w-full px-2.5 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs ${
              inStock
                ? 'btn-gold'
                : 'inline-flex items-center justify-center gap-2 min-h-11 text-xs font-medium tracking-widest uppercase border border-cream-100/15 text-cream-100/40 cursor-not-allowed'
            }`}
          >
            {!inStock ? (
              'Out of stock'
            ) : added ? (
              <>
                <Check size={15} aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag size={15} aria-hidden="true" />
                Add to cart
              </>
            )}
          </button>

          <a
            href={waLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp (opens in new tab)`}
            className="inline-flex items-center justify-center gap-1.5 min-h-11 py-2 font-body text-xs tracking-widest uppercase text-cream-100/70 hover:text-gold-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm"
          >
            <MessageCircle size={13} aria-hidden="true" />
            Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom gold line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
        aria-hidden="true"
      />
    </article>
  )
}
