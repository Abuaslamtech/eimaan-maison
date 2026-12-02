import { Award, Star, Leaf, Heart } from 'lucide-react'
import SectionHeader from './SectionHeader'

const PILLARS = [
  {
    icon: <Leaf size={20} aria-hidden="true" />,
    title: 'Skin-Safe Formulas',
    desc: 'Gentle cleansers and moisturizers made for daily use without harsh stripping.',
  },
  {
    icon: <Star size={20} aria-hidden="true" />,
    title: '1-on-1 Routine Advice',
    desc: 'Message us with your skin concerns so we can match products to your skin type.',
  },
  {
    icon: <Award size={20} aria-hidden="true" />,
    title: 'Concentrated Perfume Oils',
    desc: 'Alcohol-free oils mixed for strong projection and all-day wear on skin and fabric.',
  },
  {
    icon: <Heart size={20} aria-hidden="true" />,
    title: 'Gift-Ready Packaging',
    desc: 'Neat boxes and custom wrapping ready for birthdays, weddings, Eid, and corporate events.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-noir-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Why Eimaan Maison"
          title={
            <>
              About <span className="text-gold-gradient italic">Eimaan Maison</span>
            </>
          }
          intro="Most people buy skincare and perfumes by trial and error. Eimaan Maison helps you skip the guesswork with gentle daily body care, concentrated alcohol-free perfume oils, and direct routine advice before you buy."
        />

        {/* Borderless 4-column icon row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4 border-t border-gold-400/15">
          {PILLARS.map(p => (
            <div key={p.title} className="pt-6">
              <div className="w-10 h-10 flex items-center justify-center border border-gold-400/30 text-gold-400 mb-5">
                {p.icon}
              </div>
              <h3 className="font-display text-xl text-cream-100 mb-2.5">{p.title}</h3>
              <p className="font-body text-sm text-cream-100/80 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
