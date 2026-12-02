import { Gift, Package, Star, Heart, MessageCircle } from 'lucide-react'
import { waLink } from '../lib/contact'
import SectionHeader from './SectionHeader'

const GIFT_OPTIONS = [
  {
    icon: <Package size={20} aria-hidden="true" />,
    label: 'Gift Boxes',
    desc: 'Ready-to-give boxes pairing our skincare and perfume oils.',
  },
  {
    icon: <Star size={20} aria-hidden="true" />,
    label: 'Fragrance Sets',
    desc: 'Matched pairs of scents for daily wear or special occasions.',
  },
  {
    icon: <Heart size={20} aria-hidden="true" />,
    label: 'Skincare Sets',
    desc: 'Complete starter routines packed together for easy daily care.',
  },
  {
    icon: <Gift size={20} aria-hidden="true" />,
    label: 'Custom Packaging',
    desc: 'Custom wrapping for weddings, birthdays, Eid, and corporate gifts.',
  },
]

export default function Gifting() {
  return (
    <section
      id="gifting"
      className="section-pad"
      style={{
        background: `
          radial-gradient(ellipse 60% 40% at 100% 0%, rgba(212,168,67,0.06) 0%, transparent 60%),
          var(--noir-900)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="Ready-to-Give Sets"
              title={
                <>
                  Gifting &amp;<br />
                  <span className="text-gold-gradient italic">Special Occasions</span>
                </>
              }
              className="mb-8"
            />
            <p className="font-body text-sm md:text-base text-cream-100/80 leading-relaxed mb-4">
              Skip the last-minute wrapping. We put together skincare and fragrance gift
              boxes for birthdays, weddings, Eid, and corporate events.
            </p>
            <p className="font-body text-sm md:text-base text-cream-100/80 leading-relaxed mb-10">
              Pick a ready set or tell us your budget on WhatsApp and we will pack it for delivery.
            </p>
            <a
              href={waLink("Hi Eimaan Maison, I'd like to arrange a gift or custom packaging.")}
              target="_blank"
              rel="noopener noreferrer"
              id="gifting-enquire-cta"
              aria-label="Enquire about custom gift sets on WhatsApp (opens in new tab)"
              className="btn-gold"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>

          {/* Right: 2-column list with dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-gold-400/15 pt-8">
            {GIFT_OPTIONS.map(g => (
              <div key={g.label} className="pb-6 border-b border-gold-400/15">
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-4">
                  {g.icon}
                </div>
                <h3 className="font-display text-xl text-cream-100 mb-2">{g.label}</h3>
                <p className="font-body text-sm text-cream-100/80 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
