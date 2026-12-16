import { ChevronDown } from 'lucide-react'
import { EMAIL_ADDRESS } from '../lib/contact'
import SectionHeader from './SectionHeader'

const FAQ_ITEMS = [
  {
    q: 'Where is Eimaan Maison located?',
    a: 'Eimaan Maison is located at No. 12, Sabuwar Kasuwa, Katsina, Katsina State, Nigeria.',
  },
  {
    q: 'What products and services does Eimaan Maison offer?',
    a: 'We offer thoughtfully formulated skincare, personalized 1-on-1 skincare consultations, concentrated perfume oils, and bespoke gift boxes.',
  },
  {
    q: 'Does Eimaan Maison offer delivery across Nigeria?',
    a: 'Nationwide delivery. Fees are shown at checkout based on your state; free pickup in Katsina.',
  },
  {
    q: 'How can I book a skin consultation or place an order?',
    a: `Message us anytime on WhatsApp at +234 813 893 3237 (open 24/7 for WhatsApp orders) or email ${EMAIL_ADDRESS}.`,
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Shop online and pay by bank transfer to our Moniepoint account at checkout, then send your receipt on WhatsApp. In store we also accept cash and card.',
  },
  {
    q: 'What is your return policy?',
    a: 'For hygiene and product safety, all skincare and fragrance sales are final. If an item arrives damaged, contact us immediately on WhatsApp and we will resolve it.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="section-pad bg-noir-900">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader
          eyebrow="Common Questions"
          title={
            <>
              Frequently <span className="text-gold-gradient italic">Asked</span>
            </>
          }
          intro="Everything you need to know about ordering, delivery, consultations, and store policies."
        />

        <div className="divide-y divide-gold-400/15 border-y border-gold-400/15">
          {FAQ_ITEMS.map(item => (
            <details key={item.q} className="group py-2">
              <summary className="flex items-center justify-between gap-4 min-h-11 py-3 cursor-pointer list-none font-display text-xl text-cream-100 hover:text-gold-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm">
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="text-gold-400 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="font-body text-sm text-cream-100/80 leading-relaxed pb-4 pr-8">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
