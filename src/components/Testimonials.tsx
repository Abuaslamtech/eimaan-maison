import { Quote } from 'lucide-react'
import SectionHeader from './SectionHeader'

/**
 * Placeholder customer reviews — replace entries below with verified customer
 * quotes or connect to a reviews endpoint when ready.
 */
const REVIEWS = [
  {
    name: 'Amina S.',
    location: 'Katsina',
    quote:
      'The Body Butter keeps my skin soft all day without feeling greasy, and the consultation helped me pick a simple routine that actually works.',
  },
  {
    name: 'Zainab M.',
    location: 'Abuja',
    quote:
      'Ordered Code 03 and Floral Luxe to Abuja — delivery was smooth and the scent lasts from morning until evening.',
  },
  {
    name: 'Hauwa K.',
    location: 'Kano',
    quote:
      'The gift box presentation is thoughtful and elegant. My sister loved the skincare set.',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="section-pad bg-noir-900 border-t border-gold-400/10">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Customer Feedback"
          title={
            <>
              What <span className="text-gold-gradient italic">Customers Say</span>
            </>
          }
          intro="Feedback from buyers across Katsina, Abuja, and Kano."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map(review => (
            <figure
              key={review.name}
              className="glass-card p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <Quote size={18} className="text-gold-400/60 mb-4" aria-hidden="true" />
                <blockquote className="font-body text-sm text-cream-100/85 leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="pt-4 border-t border-gold-400/15 flex items-center justify-between">
                <span className="font-display text-lg text-cream-100">{review.name}</span>
                <span className="font-body text-xs tracking-widest uppercase text-gold-300">
                  {review.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
