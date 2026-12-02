import { ShoppingBag } from 'lucide-react'
import { useCart } from '../lib/cart'
import { formatNaira } from '../lib/format'
import { useRouter } from '../lib/router'

export default function StickyCartBar() {
  const { count, subtotal, isOpen, open } = useCart()
  const { path } = useRouter()

  if (count === 0 || isOpen || path === '/checkout') return null

  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 sm:w-full sm:max-w-md animate-fade-in-up motion-reduce:animate-none">
      <div className="bg-noir-900/95 backdrop-blur-xl border border-gold-400/35 shadow-[0_12px_40px_rgba(0,0,0,0.65)] px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 border border-gold-400/30 flex items-center justify-center text-gold-400 shrink-0">
            <ShoppingBag size={16} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-body text-xs uppercase tracking-wider text-cream-100/75 truncate">
              {count} {count === 1 ? 'item' : 'items'} in cart
            </p>
            <p className="font-display text-lg text-gold-300 leading-tight">
              {formatNaira(subtotal)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={open}
          className="btn-gold px-5 py-2.5 shrink-0"
        >
          View Cart
        </button>
      </div>
    </div>
  )
}
