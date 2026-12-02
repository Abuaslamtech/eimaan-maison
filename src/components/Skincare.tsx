import { MessageCircle } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { waLink } from '../lib/contact'
import SectionHeader from './SectionHeader'
import ProductCard from './ProductCard'

const SKINCARE_PRODUCTS = PRODUCTS.filter(p => p.category === 'skincare')

export default function Skincare() {
  return (
    <section
      id="skincare"
      className="section-pad"
      style={{
        background: 'linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 50%, var(--noir-900) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Daily Body Care"
          title={
            <>
              <span className="text-gold-gradient italic">Skincare</span> Collection
            </>
          }
          intro="Gentle cleansers, body butter, and starter sets for smooth, hydrated skin."
        />

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SKINCARE_PRODUCTS.map(product => (
            <ProductCard key={product.item_id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={waLink("Hi Eimaan Maison, I'd like to explore your full skincare collection.")}
            target="_blank"
            rel="noopener noreferrer"
            id="skincare-shop-cta"
            aria-label="Shop our full skincare collection on WhatsApp (opens in new tab)"
            className="btn-gold"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Shop on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
