import { Truck, CreditCard, Sparkles } from 'lucide-react'

const TRUST_ITEMS = [
  { icon: <Truck size={15} aria-hidden="true" />, label: 'Nationwide Delivery Across Nigeria' },
  { icon: <CreditCard size={15} aria-hidden="true" />, label: 'Cash · Bank Transfer · Card' },
  { icon: <Sparkles size={15} aria-hidden="true" />, label: '1-on-1 Skin Consultations' },
]

export default function TrustStrip() {
  return (
    <div className="bg-noir-950 border-y border-gold-400/15 py-4 px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {TRUST_ITEMS.map(item => (
          <div key={item.label} className="flex items-center gap-2.5 text-cream-100/85">
            <span className="text-gold-400">{item.icon}</span>
            <span className="font-body text-xs tracking-[0.15em] uppercase">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
