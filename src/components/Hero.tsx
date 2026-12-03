import { BookOpen, ShoppingBag, ChevronDown } from 'lucide-react'
import { waLink } from '../lib/contact'
import { Link } from '../lib/router'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-16"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,67,0.12) 0%, transparent 70%),
          radial-gradient(ellipse 60% 40% at 80% 100%, rgba(184,137,31,0.08) 0%, transparent 60%),
          linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 50%, var(--noir-900) 100%)
        `,
      }}
    >
      {/* Decorative gold lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-0 w-px h-32 bg-gradient-to-b from-transparent via-gold-400/30 to-transparent" />
        <div className="absolute top-1/3 right-0 w-px h-32 bg-gradient-to-b from-transparent via-gold-400/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-gold-400/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Pre-title badge */}
        <div className="animate-fade-in mb-7">
          <span className="inline-block font-body text-xs tracking-[0.2em] uppercase text-gold-300 border border-gold-400/30 px-5 py-2">
            Katsina · Nationwide Delivery
          </span>
        </div>

        {/* H1 */}
        <h1 className="font-display animate-fade-in-up delay-50 text-5xl sm:text-6xl lg:text-7xl font-light tracking-wide text-cream-100 mb-6 leading-tight text-balance">
          Skincare That Suits Your Skin.<br />
          <span className="text-gold-gradient italic">Perfume Oils That Last.</span>
        </h1>

        {/* Tagline */}
        <p className="font-body animate-fade-in-up delay-100 text-sm md:text-base text-cream-100/85 tracking-wider max-w-xl mx-auto mb-10 leading-relaxed text-balance">
          Get 1-on-1 routine advice on WhatsApp before you buy, or shop gentle daily body care and concentrated oils from ₦1,500.
        </p>

        {/* CTAs — 1 primary + 1 secondary */}
        <div className="animate-fade-in-up delay-150 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
          <a
            href={waLink("Hi Eimaan Maison, I'd like to book a skincare consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-consult-cta"
            aria-label="Book a personalized skincare consultation on WhatsApp (opens in new tab)"
            className="btn-gold w-full sm:w-auto"
          >
            <BookOpen size={15} aria-hidden="true" />
            Book a Consultation
          </a>
          <Link
            to="/shop"
            id="hero-explore-cta"
            aria-label="Shop our skincare and fragrance collection"
            className="btn-ghost w-full sm:w-auto"
          >
            <ShoppingBag size={15} aria-hidden="true" />
            Shop Collection
          </Link>
        </div>
      </div>

      {/* Scroll indicator (hidden on short viewports to prevent CTA overlap) */}
      <a
        href="#skincare"
        aria-label="Scroll down to Skincare Collection"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-400/80 hover:text-gold-400 transition-colors animate-fade-in delay-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded px-3 py-1 [@media(max-height:700px)]:hidden"
      >
        <span className="font-body text-xs tracking-[0.2em] uppercase">Discover</span>
        <ChevronDown size={16} className="animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </section>
  )
}
