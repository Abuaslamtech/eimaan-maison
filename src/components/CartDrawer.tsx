import { useEffect, useRef } from 'react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../lib/cart'
import { formatNaira } from '../lib/format'
import { Link } from '../lib/router'

export default function CartDrawer() {
  const { lines, count, subtotal, isOpen, close, setQty, remove } = useCart()
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = ''
      if (wasOpenRef.current) {
        previousFocusRef.current?.focus()
        wasOpenRef.current = false
      }
      return
    }

    wasOpenRef.current = true
    previousFocusRef.current = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = panelRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      firstFocusable?.focus()
    }, 10)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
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
  }, [isOpen, close])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in motion-reduce:animate-none"
        onClick={close}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 w-full max-w-md h-full bg-noir-900 border-l border-gold-400/20 flex flex-col shadow-2xl animate-fade-in-up motion-reduce:animate-none"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gold-400/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-gold-400" aria-hidden="true" />
            <h2 className="font-display text-2xl text-cream-100">
              Your Cart {count > 0 && <span className="text-gold-300 text-lg">({count})</span>}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-cream-100/80 hover:text-gold-400 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {lines.length === 0 ? (
          <div className="flex-1 px-6 py-12 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 border border-gold-400/25 flex items-center justify-center text-gold-400 mb-5">
              <ShoppingBag size={24} aria-hidden="true" />
            </div>
            <p className="font-display text-2xl text-cream-100 mb-2">Your cart is empty</p>
            <p className="font-body text-sm text-cream-100/70 mb-8 max-w-xs">
              Explore our skincare essentials and concentrated perfume oils to get started.
            </p>
            <Link to="/shop" onClick={close} className="btn-gold">
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-gold-400/10">
              {lines.map(({ product, qty, unitPrice, lineTotal, isWholesale, wholesalePrice, wholesaleMinQty }) => (
                <li key={product.item_id} className="py-4 flex gap-4">
                  <img
                    src={product.img}
                    alt={product.name}
                    width={72}
                    height={90}
                    className="w-16 h-20 object-cover bg-noir-800 border border-gold-400/15 shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg text-cream-100 leading-snug">
                          {product.name}
                        </h3>
                        <p className="font-body text-xs text-cream-100/65">
                          {formatNaira(unitPrice)} each
                          {isWholesale && (
                            <span className="ml-2 text-gold-300 font-medium">· Wholesale</span>
                          )}
                        </p>
                        {!isWholesale && wholesalePrice && wholesaleMinQty && (
                          <p className="font-body text-[11px] text-gold-300/80 mt-0.5">
                            Add {wholesaleMinQty - qty} more for {formatNaira(wholesalePrice)}/pc wholesale
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(product.item_id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-cream-100/55 hover:text-gold-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-3">
                      <div className="inline-flex items-center border border-gold-400/25">
                        <button
                          type="button"
                          onClick={() => setQty(product.item_id, qty - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-300 hover:bg-gold-400/5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-[2.25rem] text-center font-body text-xs text-cream-100"
                          aria-label={`Quantity ${qty}`}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.item_id, qty + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-300 hover:bg-gold-400/5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-display text-lg text-gold-300">
                        {formatNaira(lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="p-6 border-t border-gold-400/15 bg-noir-950/60 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="font-body text-xs uppercase tracking-widest text-cream-100/75">
                  Subtotal
                </span>
                <span className="font-display text-2xl text-gold-300">
                  {formatNaira(subtotal)}
                </span>
              </div>
              <p className="font-body text-xs text-cream-100/60">
                Delivery calculated at checkout.
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <Link to="/checkout" onClick={close} className="btn-gold w-full">
                  Checkout
                </Link>
                <button type="button" onClick={close} className="btn-ghost w-full">
                  Continue shopping
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
