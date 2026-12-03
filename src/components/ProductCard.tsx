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
  const { add, openProduct } = useCart()
  const [added, setAdded] = useState(false)

  const badge = product.tag ?? product.type
  const inStock = product.availability === 'in_stock'
  const message =
    product.category === 'fragrance'
      ? `Hi Eimaan Maison, I'd like to order ${product.name} (${formatPrice(product.price)}).`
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
      {/* Product image — tap to view full details */}
      <button
        type="button"
        onClick={() => openProduct(product)}
        aria-label={`View details for ${product.name}`}
        className="relative overflow-hidden aspect-[4/5] sm:aspect-[3/4] shrink-0 bg-noir-800 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-400"
      >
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
          <div className="absolute top-3 left-3">
            <span className="inline-block font-body text-xs font-medium tracking-[0.15em] uppercase text-gold-300 border border-gold-400/40 bg-noir-900/90 backdrop-blur-sm px-2.5 py-1">
              {badge}
            </span>
          </div>
        )}
        <span className="absolute bottom-3 right-3 font-body text-[11px] tracking-widest uppercase text-cream-100/90 bg-noir-950/80 border border-gold-400/25 px-2.5 py-1">
          View details
        </span>
        <div
          className="absolute inset-0 bg-gradient-to-t from-noir-900/60 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-200 pointer-events-none"
          aria-hidden="true"
        />
      </button>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-3 mb-1">
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="text-left font-display text-xl text-cream-100 hover:text-gold-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm"
          >
            {product.name}
          </button>
          <span className="font-display text-lg font-medium text-gold-300 shrink-0">
            {formatPrice(product.price)}
          </span>
        </div>

        {product.wholesale_price && product.wholesale_min_qty && (
          <p className="font-body text-xs text-gold-300/80 mb-3">
            Wholesale ({product.wholesale_min_qty}+ pcs): {formatPrice(product.wholesale_price)}/pc
          </p>
        )}

        <p className="font-body text-sm text-cream-100/80 leading-relaxed mb-5 flex-1">
          {product.desc}{' '}
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="text-gold-300 hover:text-gold-200 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm"
          >
            Full details
          </button>
        </p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            className={`w-full px-4 py-2.5 ${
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
