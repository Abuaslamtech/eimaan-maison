import { MessageCircle } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { waLink } from '../lib/contact'
import SectionHeader from './SectionHeader'
import ProductCard from './ProductCard'

const FRAGRANCE_PRODUCTS = PRODUCTS.filter(p => p.category === 'fragrance')

export default function Fragrance() {
  return (
    <section
      id="fragrance"
      className="section-pad"
      style={{
        background: `
          radial-gradient(ellipse 80% 40% at 0% 50%, rgba(212,168,67,0.06) 0%, transparent 60%),
          linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 50%, var(--noir-900) 100%)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Alcohol-Free Oils"
          title={
            <>
              Perfumes &amp; <span className="text-gold-gradient italic">Fragrance</span>
            </>
          }
          intro="Concentrated perfume oils built to stay warm and noticeable from morning to night."
        />

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FRAGRANCE_PRODUCTS.map(product => (
            <ProductCard key={product.item_id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={waLink("Hi Eimaan Maison, I'd like to explore your fragrance collection.")}
            target="_blank"
            rel="noopener noreferrer"
            id="fragrance-explore-cta"
            aria-label="Explore our full fragrance collection on WhatsApp (opens in new tab)"
            className="btn-gold"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
