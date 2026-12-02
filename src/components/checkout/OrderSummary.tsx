import { DELIVERY_DISCLAIMER, type DeliveryMethod } from '../../data/delivery'
import type { CartLine } from '../../lib/cart'
import { formatNaira } from '../../lib/format'

interface OrderSummaryProps {
  lines: CartLine[]
  subtotal: number
  method: DeliveryMethod
  state: string
  fee: number
  total: number
}

export default function OrderSummary({
  lines,
  subtotal,
  method,
  state,
  fee,
  total,
}: OrderSummaryProps) {
  const feeDisplay =
    method === 'pickup'
      ? 'Free'
      : !state
        ? 'Select state'
        : formatNaira(fee)

  return (
    <aside className="glass-card p-6 lg:sticky lg:top-28" aria-label="Order summary">
      <h2 className="font-display text-2xl text-cream-100 mb-5">Order Summary</h2>

      <ul className="divide-y divide-gold-400/10 mb-5">
        {lines.map(({ product, qty, lineTotal }) => (
          <li key={product.item_id} className="py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.img}
                alt={product.name}
                width={48}
                height={60}
                className="w-12 h-14 object-cover bg-noir-800 border border-gold-400/15 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-base text-cream-100 truncate">{product.name}</p>
                <p className="font-body text-xs text-cream-100/65">Qty: {qty}</p>
              </div>
            </div>
            <span className="font-display text-base text-gold-300 shrink-0">
              {formatNaira(lineTotal)}
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-gold-400/15 pt-4 space-y-2.5">
        <div className="flex justify-between text-sm font-body text-cream-100/80">
          <span>Subtotal</span>
          <span>{formatNaira(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm font-body text-cream-100/80">
          <span>{method === 'pickup' ? 'Store Pickup' : 'Delivery'}</span>
          <span>{feeDisplay}</span>
        </div>
        <div className="gold-divider my-2" />
        <div className="flex justify-between items-baseline pt-1">
          <span className="font-body text-xs uppercase tracking-widest text-cream-100/80">
            Total
          </span>
          <span className="font-display text-2xl text-gold-300">{formatNaira(total)}</span>
        </div>
        {method === 'delivery' && (
          <p className="font-body text-xs text-cream-100/55 pt-1 leading-relaxed">
            {DELIVERY_DISCLAIMER}
          </p>
        )}
      </div>
    </aside>
  )
}
