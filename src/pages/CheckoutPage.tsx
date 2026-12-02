import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MapPin, ShoppingBag, Store, Truck } from 'lucide-react'
import {
  DELIVERY_DISCLAIMER,
  DELIVERY_STATE_GROUPS,
  DELIVERY_ZONES,
  deliveryFee,
  PICKUP_ADDRESS,
  type DeliveryMethod,
} from '../data/delivery'
import { trackEvent } from '../lib/analytics'
import { useCart } from '../lib/cart'
import { formatNaira } from '../lib/format'
import { generateOrderRef, type Order } from '../lib/order'
import { Link } from '../lib/router'
import OrderSummary from '../components/checkout/OrderSummary'
import PaymentView from '../components/checkout/PaymentView'

const LAST_ORDER_KEY = 'em-last-order'
const ORDER_TTL_MS = 48 * 60 * 60 * 1000
const NG_PHONE_RE = /^(\+?234|0)[789][01]\d{8}$/

interface FormErrors {
  name?: string
  phone?: string
  state?: string
  city?: string
  address?: string
  terms?: string
}

const inputBase =
  'w-full min-h-11 px-3.5 py-2.5 bg-noir-800/80 border text-sm font-body text-cream-100 placeholder:text-cream-100/40 focus:outline-none focus:ring-1 focus:ring-gold-400'

export default function CheckoutPage() {
  const { lines, subtotal, hydrated, clear } = useCart()
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)
  const trackedCheckoutRef = useRef(false)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [method, setMethod] = useState<DeliveryMethod>('delivery')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [landmark, setLandmark] = useState('')
  const [note, setNote] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const stateRef = useRef<HTMLSelectElement>(null)
  const cityRef = useRef<HTMLInputElement>(null)
  const addressRef = useRef<HTMLInputElement>(null)
  const termsRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!hydrated) return
    if (lines.length > 0) {
      if (!trackedCheckoutRef.current) {
        trackedCheckoutRef.current = true
        trackEvent('begin_checkout', {
          currency: 'NGN',
          value: subtotal,
          items: lines.map(l => ({
            item_id: l.product.item_id,
            item_name: l.product.name,
            quantity: l.qty,
          })),
        })
      }
      return
    }
    try {
      const raw = window.localStorage.getItem(LAST_ORDER_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Order
        const createdMs = Date.parse(parsed?.createdAt ?? '')
        const isFresh = Number.isFinite(createdMs) && Date.now() - createdMs < ORDER_TTL_MS
        if (parsed && typeof parsed.ref === 'string' && Array.isArray(parsed.lines) && isFresh) {
          setPlacedOrder(parsed)
        } else {
          window.localStorage.removeItem(LAST_ORDER_KEY)
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, lines, subtotal])

  const fee = deliveryFee(method, state)
  const total = subtotal + fee

  const clearStoredOrder = () => {
    setPlacedOrder(null)
    try {
      window.localStorage.removeItem(LAST_ORDER_KEY)
    } catch {
      // Ignore
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const nextErrors: FormErrors = {}
    const cleanName = name.trim()
    const cleanPhone = phone.replace(/\s+/g, '')

    if (!cleanName) {
      nextErrors.name = 'Enter your full name.'
    }
    if (!cleanPhone || !NG_PHONE_RE.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid Nigerian WhatsApp number (e.g. 0803 123 4567).'
    }
    if (method === 'delivery') {
      if (!state) nextErrors.state = 'Select your delivery state.'
      if (!city.trim()) nextErrors.city = 'Enter your city or LGA.'
      if (!address.trim()) nextErrors.address = 'Enter your street address.'
    }
    if (!acceptTerms) {
      nextErrors.terms = 'Please confirm that you understand all sales are final.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.phone) phoneRef.current?.focus()
      else if (nextErrors.state) stateRef.current?.focus()
      else if (nextErrors.city) cityRef.current?.focus()
      else if (nextErrors.address) addressRef.current?.focus()
      else if (nextErrors.terms) termsRef.current?.focus()
      return
    }

    const order: Order = {
      ref: generateOrderRef(),
      createdAt: new Date().toISOString(),
      lines: lines.map(({ product, qty, unitPrice, lineTotal }) => ({
        item_id: product.item_id,
        name: product.name,
        qty,
        unitPrice,
        lineTotal,
      })),
      subtotal,
      fee,
      total,
      customer: {
        name: cleanName,
        phone: cleanPhone,
        email: email.trim() || undefined,
      },
      delivery:
        method === 'pickup'
          ? { method: 'pickup', note: note.trim() || undefined }
          : {
              method: 'delivery',
              state,
              city: city.trim(),
              address: address.trim(),
              landmark: landmark.trim() || undefined,
              note: note.trim() || undefined,
            },
    }

    try {
      window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
    } catch {
      // Ignore storage errors
    }

    trackEvent('purchase', {
      transaction_id: order.ref,
      currency: 'NGN',
      value: order.total,
      shipping: order.fee,
      items: order.lines.map(l => ({
        item_id: l.item_id,
        item_name: l.name,
        quantity: l.qty,
        price: l.unitPrice,
      })),
    })

    clear()
    setPlacedOrder(order)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      className="pt-28 pb-20 min-h-screen"
      style={{
        background:
          'linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 50%, var(--noir-900) 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {!hydrated ? (
          <div className="glass-card p-10 max-w-md mx-auto text-center">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-gold-300 mb-2">
              Loading Checkout
            </p>
            <p className="font-body text-sm text-cream-100/70">
              Preparing your cart and delivery options...
            </p>
          </div>
        ) : placedOrder && lines.length === 0 ? (
          <PaymentView order={placedOrder} onClearOrder={clearStoredOrder} />
        ) : lines.length === 0 ? (
          <div className="glass-card p-12 text-center max-w-md mx-auto">
            <div className="w-14 h-14 border border-gold-400/25 flex items-center justify-center text-gold-400 mx-auto mb-5">
              <ShoppingBag size={24} aria-hidden="true" />
            </div>
            <h1 className="font-display text-3xl text-cream-100 mb-2">Your cart is empty</h1>
            <p className="font-body text-sm text-cream-100/75 mb-8">
              Add skincare or perfume oils to your cart before checking out.
            </p>
            <Link to="/shop" className="btn-gold">
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-2">
                Eimaan Maison Checkout
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-light text-cream-100">
                Complete Your <span className="text-gold-gradient italic">Order</span>
              </h1>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left: Checkout Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="lg:col-span-7 space-y-6 order-last lg:order-first"
              >
                {/* Contact */}
                <div className="glass-card p-6 space-y-4">
                  <h2 className="font-display text-2xl text-cream-100">Contact Details</h2>

                  <div>
                    <label htmlFor="checkout-name" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                      Full Name <span className="text-gold-400">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="checkout-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'checkout-name-err' : undefined}
                      placeholder="Amina Bello"
                      className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'}`}
                    />
                    {errors.name && (
                      <p id="checkout-name-err" className="font-body text-xs text-red-400 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="checkout-phone" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                        WhatsApp Number <span className="text-gold-400">*</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="checkout-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'checkout-phone-err' : undefined}
                        placeholder="0803 123 4567"
                        className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'}`}
                      />
                      {errors.phone && (
                        <p id="checkout-phone-err" className="font-body text-xs text-red-400 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-email" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                        Email <span className="text-cream-100/45">(optional)</span>
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="amina@example.com"
                        className={`${inputBase} border-gold-400/25 focus:border-gold-400`}
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Method & Location */}
                <div className="glass-card p-6 space-y-4">
                  <h2 className="font-display text-2xl text-cream-100">Delivery Location</h2>

                  <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Delivery method">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={method === 'delivery'}
                      onClick={() => setMethod('delivery')}
                      className={`min-h-11 p-4 text-left border transition-colors flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                        method === 'delivery'
                          ? 'border-gold-400 bg-gold-400/10'
                          : 'border-gold-400/20 hover:border-gold-400/40'
                      }`}
                    >
                      <Truck size={18} className="text-gold-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block font-body text-xs uppercase tracking-wider text-cream-100 font-medium">
                          Nationwide Delivery
                        </span>
                        <span className="block font-body text-xs text-cream-100/65 mt-0.5">
                          From {formatNaira(DELIVERY_ZONES.katsina.fee)}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={method === 'pickup'}
                      onClick={() => setMethod('pickup')}
                      className={`min-h-11 p-4 text-left border transition-colors flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                        method === 'pickup'
                          ? 'border-gold-400 bg-gold-400/10'
                          : 'border-gold-400/20 hover:border-gold-400/40'
                      }`}
                    >
                      <Store size={18} className="text-gold-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block font-body text-xs uppercase tracking-wider text-cream-100 font-medium">
                          In-Store Pickup
                        </span>
                        <span className="block font-body text-xs text-cream-100/65 mt-0.5">
                          Katsina · Free
                        </span>
                      </div>
                    </button>
                  </div>

                  {method === 'pickup' ? (
                    <div className="flex items-start gap-3 bg-noir-950/60 border border-gold-400/15 p-4">
                      <MapPin size={16} className="text-gold-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="font-body text-sm text-cream-100/80">
                        <p className="text-cream-100 font-medium">Pickup Location</p>
                        <p>{PICKUP_ADDRESS}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-1">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="checkout-state" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                            State <span className="text-gold-400">*</span>
                          </label>
                          <select
                            ref={stateRef}
                            id="checkout-state"
                            required
                            value={state}
                            onChange={e => setState(e.target.value)}
                            aria-invalid={Boolean(errors.state)}
                            aria-describedby={errors.state ? 'checkout-state-err' : undefined}
                            className={`${inputBase} ${errors.state ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'}`}
                          >
                            <option value="">Select state</option>
                            {DELIVERY_STATE_GROUPS.map(group => (
                              <optgroup
                                key={group.label}
                                label={`${group.label} — ${formatNaira(group.fee)} (${group.eta})`}
                                className="bg-noir-900 text-gold-300"
                              >
                                {group.states.map(s => (
                                  <option key={s} value={s} className="bg-noir-900 text-cream-100">
                                    {s} — {formatNaira(group.fee)}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          {errors.state && (
                            <p id="checkout-state-err" className="font-body text-xs text-red-400 mt-1">
                              {errors.state}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="checkout-city" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                            City / LGA <span className="text-gold-400">*</span>
                          </label>
                          <input
                            ref={cityRef}
                            id="checkout-city"
                            type="text"
                            required
                            value={city}
                            onChange={e => setCity(e.target.value)}
                            aria-invalid={Boolean(errors.city)}
                            aria-describedby={errors.city ? 'checkout-city-err' : undefined}
                            placeholder="Nassarawa"
                            className={`${inputBase} ${errors.city ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'}`}
                          />
                          {errors.city && (
                            <p id="checkout-city-err" className="font-body text-xs text-red-400 mt-1">
                              {errors.city}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="checkout-address" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                          Street Address <span className="text-gold-400">*</span>
                        </label>
                        <input
                          ref={addressRef}
                          id="checkout-address"
                          type="text"
                          required
                          autoComplete="street-address"
                          value={address}
                          onChange={e => setAddress(e.target.value)}
                          aria-invalid={Boolean(errors.address)}
                          aria-describedby={errors.address ? 'checkout-address-err' : undefined}
                          placeholder="12 Zoo Road"
                          className={`${inputBase} ${errors.address ? 'border-red-400' : 'border-gold-400/25 focus:border-gold-400'}`}
                        />
                        {errors.address && (
                          <p id="checkout-address-err" className="font-body text-xs text-red-400 mt-1">
                            {errors.address}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="checkout-landmark" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                          Nearest Landmark <span className="text-cream-100/45">(optional)</span>
                        </label>
                        <input
                          id="checkout-landmark"
                          type="text"
                          value={landmark}
                          onChange={e => setLandmark(e.target.value)}
                          placeholder="Opposite Ado Bayero Mall"
                          className={`${inputBase} border-gold-400/25 focus:border-gold-400`}
                        />
                      </div>
                      <p className="font-body text-xs text-cream-100/60">
                        {DELIVERY_DISCLAIMER}
                      </p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="checkout-note" className="block font-body text-xs uppercase tracking-wider text-cream-100/80 mb-1.5">
                      Order Note <span className="text-cream-100/45">(optional)</span>
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={2}
                      value={note}
                      onChange={e => setNote(e.target.value)}
                      placeholder="Any delivery instructions or gift note..."
                      className={`${inputBase} border-gold-400/25 focus:border-gold-400 min-h-[4.5rem]`}
                    />
                  </div>
                </div>

                {/* Review & Place Order */}
                <div className="glass-card p-6 space-y-5">
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer min-h-11 py-1">
                      <input
                        ref={termsRef}
                        type="checkbox"
                        checked={acceptTerms}
                        onChange={e => setAcceptTerms(e.target.checked)}
                        aria-invalid={Boolean(errors.terms)}
                        aria-describedby={errors.terms ? 'checkout-terms-err' : undefined}
                        className="mt-1 h-4 w-4 accent-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                      />
                      <span className="font-body text-sm text-cream-100/80 leading-relaxed">
                        For hygiene and product safety, all skincare and fragrance sales are final.
                      </span>
                    </label>
                    {errors.terms && (
                      <p id="checkout-terms-err" className="font-body text-xs text-red-400 mt-1">
                        {errors.terms}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-gold w-full">
                    Place Order · {formatNaira(total)}
                  </button>
                </div>
              </form>

              {/* Right: Order Summary */}
              <div className="lg:col-span-5 order-first lg:order-last">
                <OrderSummary
                  lines={lines}
                  subtotal={subtotal}
                  method={method}
                  state={state}
                  fee={fee}
                  total={total}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
