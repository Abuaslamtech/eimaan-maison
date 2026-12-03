import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../lib/cart'
import { waLink } from '../lib/contact'
import { formatNaira, priceToNumber } from '../lib/format'

export default function ProductDetailModal() {
  const { activeProduct, closeProduct, add } = useCart()
  const [qty, setQty] = useState(1)
  const panelRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setQty(1)
  }, [activeProduct?.item_id])

  useEffect(() => {
    if (!activeProduct) {
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
      return
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = panelRef.current?.querySelector<HTMLElement>(
        'button:not([disabled]), a[href]'
      )
      firstFocusable?.focus()
    }, 10)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProduct()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href]'
        )
      )
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeProduct, closeProduct])

  if (!activeProduct) return null

  const badge = activeProduct.tag ?? activeProduct.type
  const inStock = activeProduct.availability === 'in_stock'
  const retailPrice = priceToNumber(activeProduct.price)
  const wsPrice = activeProduct.wholesale_price ? priceToNumber(activeProduct.wholesale_price) : 0
  const wsMin = activeProduct.wholesale_min_qty ?? 0
  const hasWholesale = wsPrice > 0 && wsMin > 0
  const isWholesale = hasWholesale && qty >= wsMin
  const unitPrice = isWholesale ? wsPrice : retailPrice
  const totalPrice = unitPrice * qty

  const waMessage = `Hi Eimaan Maison, I'd like to enquire about ${activeProduct.name}${
    activeProduct.size ? ` (${activeProduct.size})` : ''
  } — ${qty} ${qty === 1 ? 'pc' : 'pcs'} (${formatNaira(totalPrice)}).`

  const handleAdd = () => {
    if (!inStock) return
    add(activeProduct.item_id, qty)
    closeProduct()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fade-in motion-reduce:animate-none"
        onClick={closeProduct}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={activeProduct.name}
        className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-noir-900 border border-gold-400/25 shadow-2xl animate-fade-in-up motion-reduce:animate-none"
      >
        <button
          type="button"
          onClick={closeProduct}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center bg-noir-950/85 border border-gold-400/30 text-cream-100/90 hover:text-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative bg-noir-800 aspect-[4/5] md:aspect-auto md:h-full min-h-[280px]">
            <img
              src={activeProduct.img}
              alt={activeProduct.name}
              className="w-full h-full object-cover"
            />
            {badge && (
              <span className="absolute top-3 left-3 font-body text-xs font-medium tracking-[0.15em] uppercase text-gold-300 border border-gold-400/40 bg-noir-900/90 backdrop-blur-sm px-2.5 py-1">
                {badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                {activeProduct.size && (
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-1">
                    Size: {activeProduct.size}
                  </p>
                )}
                <h2 className="font-display text-3xl text-cream-100 leading-tight pr-10">
                  {activeProduct.name}
                </h2>
              </div>

              {/* Retail & Wholesale pricing tiers */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  className={`p-3 border ${
                    !isWholesale
                      ? 'border-gold-400 bg-gold-400/10'
                      : 'border-gold-400/20 bg-noir-950/40'
                  }`}
                >
                  <span className="block font-body text-[11px] uppercase tracking-wider text-cream-100/65">
                    Retail (1–{hasWholesale ? wsMin - 1 : 4} pcs)
                  </span>
                  <span className="font-display text-xl text-cream-100">
                    {formatNaira(retailPrice)}
                  </span>
                </div>

                {hasWholesale && (
                  <button
                    type="button"
                    onClick={() => setQty(q => Math.max(q, wsMin))}
                    className={`p-3 border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                      isWholesale
                        ? 'border-gold-400 bg-gold-400/15'
                        : 'border-gold-400/20 bg-noir-950/40 hover:border-gold-400/45'
                    }`}
                  >
                    <span className="block font-body text-[11px] uppercase tracking-wider text-gold-300">
                      Wholesale ({wsMin}+ pcs)
                    </span>
                    <span className="font-display text-xl text-gold-300">
                      {formatNaira(wsPrice)}/pc
                    </span>
                  </button>
                )}
              </div>

              {/* Full description */}
              <p className="font-body text-sm text-cream-100/85 leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-2 border-t border-gold-400/15">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center border border-gold-400/25">
                  <button
                    type="button"
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-300 hover:bg-gold-400/5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
                  >
                    <Minus size={14} aria-hidden="true" />
                  </button>
                  <span className="min-w-[2.5rem] text-center font-body text-sm text-cream-100">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(q => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-300 hover:bg-gold-400/5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="text-right">
                  <span className="block font-body text-[11px] uppercase tracking-wider text-cream-100/60">
                    {isWholesale ? 'Wholesale total' : 'Total'}
                  </span>
                  <span className="font-display text-2xl text-gold-300">
                    {formatNaira(totalPrice)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={handleAdd}
                className={`w-full ${inStock ? 'btn-gold' : 'min-h-11 border border-cream-100/15 text-cream-100/40 cursor-not-allowed text-xs uppercase tracking-widest'}`}
              >
                <ShoppingBag size={15} aria-hidden="true" />
                {inStock ? `Add ${qty} to Cart · ${formatNaira(totalPrice)}` : 'Out of stock'}
              </button>

              <a
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Ask or Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
