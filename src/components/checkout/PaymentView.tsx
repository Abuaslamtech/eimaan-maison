import { useEffect, useState } from 'react'
import { Check, Copy, MessageCircle, ShieldCheck } from 'lucide-react'
import { waLink } from '../../lib/contact'
import { formatNaira } from '../../lib/format'
import { buildOrderMessage, type Order } from '../../lib/order'
import { BANK_DETAILS } from '../../lib/payment'
import { useRouter } from '../../lib/router'

interface PaymentViewProps {
  order: Order
  onClearOrder: () => void
}

type CopyField = 'bank' | 'name' | 'number' | 'amount' | 'details'

export default function PaymentView({ order, onClearOrder }: PaymentViewProps) {
  const { navigate } = useRouter()
  const [copied, setCopied] = useState<CopyField | null>(null)

  const message = buildOrderMessage(order)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopy = async (field: CopyField, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(field)
    } catch {
      // Clipboard API unavailable
    }
  }

  const handleContinueShopping = () => {
    onClearOrder()
    navigate('/shop')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 border border-gold-400/35 flex items-center justify-center text-gold-400 shrink-0">
            <ShieldCheck size={20} aria-hidden="true" />
          </div>
          <div>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-1">
              Awaiting Payment
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-light text-cream-100 leading-tight">
              Order <span className="text-gold-gradient">{order.ref}</span> placed
            </h1>
            <p className="font-body text-sm text-cream-100/75 mt-2">
              Transfer the exact total below, then send your receipt on WhatsApp for confirmation and dispatch.
            </p>
          </div>
        </div>

        <div className="gold-divider" />

        {/* Bank details card */}
        <div className="bg-noir-950/70 border border-gold-400/20 p-5 space-y-4">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300">
            Bank Transfer Details
          </p>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 py-2 border-b border-gold-400/10">
              <div>
                <span className="block font-body text-xs text-cream-100/60 uppercase tracking-wider">
                  Bank Name
                </span>
                <span className="font-display text-lg text-cream-100">{BANK_DETAILS.bankName}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('bank', BANK_DETAILS.bankName)}
                className="min-h-11 px-3 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-gold-300 hover:text-gold-200 border border-gold-400/25 hover:border-gold-400/50 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                {copied === 'bank' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied === 'bank' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-2 border-b border-gold-400/10">
              <div>
                <span className="block font-body text-xs text-cream-100/60 uppercase tracking-wider">
                  Account Name
                </span>
                <span className="font-display text-lg text-cream-100">{BANK_DETAILS.accountName}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('name', BANK_DETAILS.accountName)}
                className="min-h-11 px-3 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-gold-300 hover:text-gold-200 border border-gold-400/25 hover:border-gold-400/50 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                {copied === 'name' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied === 'name' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-2 border-b border-gold-400/10">
              <div>
                <span className="block font-body text-xs text-cream-100/60 uppercase tracking-wider">
                  Account Number
                </span>
                <span className="font-display text-2xl tracking-wider text-gold-300">
                  {BANK_DETAILS.accountNumber}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('number', BANK_DETAILS.accountNumber)}
                className="min-h-11 px-3 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-gold-300 hover:text-gold-200 border border-gold-400/25 hover:border-gold-400/50 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                {copied === 'number' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied === 'number' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div>
                <span className="block font-body text-xs text-cream-100/60 uppercase tracking-wider">
                  Exact Amount to Transfer
                </span>
                <span className="font-display text-2xl text-cream-100">
                  {formatNaira(order.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('amount', String(order.total))}
                className="min-h-11 px-3 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-gold-300 hover:text-gold-200 border border-gold-400/25 hover:border-gold-400/50 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                {copied === 'amount' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied === 'amount' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        <p className="font-body text-sm text-cream-100/85 bg-gold-400/5 border border-gold-400/20 px-4 py-3">
          Use <strong className="text-gold-300 font-medium">{order.ref}</strong> as your transfer narration/description. Your order will only be processed and dispatched after payment is confirmed.
        </p>

        {/* Step-by-step WhatsApp receipt checklist */}
        <div className="bg-noir-950/50 border border-gold-400/15 px-5 py-4 space-y-2">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300">
            How to confirm your order
          </p>
          <ol className="list-decimal list-inside space-y-1 font-body text-sm text-cream-100/80">
            <li>Tap <strong className="text-cream-100 font-medium">I&apos;ve paid — send receipt on WhatsApp</strong> below.</li>
            <li>Send the pre-filled order message in the chat.</li>
            <li>Tap the attach (<strong className="text-cream-100 font-medium">📎</strong>) button and send your transfer screenshot.</li>
          </ol>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-1">
          <a
            href={waLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full text-center"
          >
            <MessageCircle size={16} aria-hidden="true" />
            I&apos;ve paid — send receipt on WhatsApp
          </a>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={handleContinueShopping}
              className="btn-ghost flex-1"
            >
              Start a new order
            </button>
            <button
              type="button"
              onClick={() => handleCopy('details', message)}
              className="btn-ghost flex-1"
            >
              {copied === 'details' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied === 'details' ? 'Order details copied' : 'Copy order details'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
