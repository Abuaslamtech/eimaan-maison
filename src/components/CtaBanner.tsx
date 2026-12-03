import { MessageCircle, BookOpen } from 'lucide-react'
import { waLink } from '../lib/contact'

export default function CtaBanner() {
  return (
    <section
      id="contact"
      className="section-pad"
      style={{
        background: `
          linear-gradient(135deg,
            rgba(212,168,67,0.12) 0%,
            rgba(184,137,31,0.06) 50%,
            rgba(212,168,67,0.10) 100%
          ),
          var(--noir-900)
        `,
      }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-5">
          Order or Ask a Question
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-cream-100 mb-6 leading-tight text-balance">
          Ready to build your routine<br />
          <span className="text-gold-gradient italic">or pick a scent?</span>
        </h2>
        <div className="gold-divider w-24 mx-auto mb-8" />
        <p className="font-body text-sm md:text-base text-cream-100/80 mb-10 max-w-md mx-auto text-balance leading-relaxed">
          Message us on WhatsApp for routine advice, product sizes, gift boxes, or nationwide delivery.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp"
            aria-label="Chat with Eimaan Maison on WhatsApp (opens in new tab)"
            className="btn-gold w-full sm:w-auto"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp Eimaan Maison
          </a>
          <a
            href={waLink("Hi Eimaan Maison, I'd like to book a skincare consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-consult"
            aria-label="Book a skincare consultation session via WhatsApp (opens in new tab)"
            className="btn-ghost w-full sm:w-auto"
          >
            <BookOpen size={16} aria-hidden="true" />
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
