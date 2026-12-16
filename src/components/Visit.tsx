import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react'
import {
  EMAIL_ADDRESS,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  WHATSAPP_DISPLAY,
  waLink,
} from '../lib/contact'
import SectionHeader from './SectionHeader'

const HOURS = [
  { label: 'WhatsApp Orders', time: 'Open 24 Hours (Mon – Sun)' },
  { label: 'In-Store Visits', time: 'Mon – Sun · Message ahead to confirm' },
]

export default function Visit() {
  return (
    <section
      id="visit"
      className="section-pad"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 100%, rgba(212,168,67,0.08) 0%, transparent 70%),
          linear-gradient(180deg, var(--noir-900) 0%, var(--noir-800) 100%)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Come See Us"
          title={
            <>
              Visit <span className="text-gold-gradient italic">Eimaan Maison</span>
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: contact info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="glass-card p-7">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center text-gold-400 flex-shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-2">
                    Address
                  </p>
                  <p className="font-display text-lg text-cream-100 leading-relaxed">
                    No. 12, Sabuwar Kasuwa<br />
                    Katsina, Katsina State<br />
                    Nigeria
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="visit-maps-link"
                    aria-label="Get directions to Eimaan Maison on Google Maps (opens in new tab)"
                    className="inline-flex items-center gap-1.5 mt-2 min-h-11 py-2 font-body text-xs tracking-widest uppercase text-gold-300 hover:text-gold-200 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm"
                  >
                    Get Directions <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="glass-card p-7">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center text-gold-400 flex-shrink-0">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-3">
                    Hours &amp; Availability
                  </p>
                  {HOURS.map(h => (
                    <div
                      key={h.label}
                      className="flex flex-wrap justify-between items-center gap-2 py-2.5 border-b border-gold-400/10 last:border-0"
                    >
                      <span className="font-body text-sm text-cream-100/80">{h.label}</span>
                      <span className="font-display text-base text-cream-100">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="glass-card p-7 space-y-3">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-2">
                Contact
              </p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                id="visit-phone-link"
                aria-label={`Call Eimaan Maison at ${PHONE_DISPLAY}`}
                className="flex items-center gap-3 group min-h-11 py-1.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                <div className="w-9 h-9 border border-gold-400/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-400/10 transition-colors flex-shrink-0">
                  <Phone size={15} aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-body text-xs uppercase tracking-wider text-cream-100/60">
                    Call
                  </span>
                  <span className="font-display text-base text-cream-100 group-hover:text-gold-400 transition-colors">
                    {PHONE_DISPLAY}
                  </span>
                </div>
              </a>

              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                id="visit-whatsapp-link"
                aria-label="Chat with Eimaan Maison on WhatsApp (opens in new tab)"
                className="flex items-center gap-3 group min-h-11 py-1.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                <div className="w-9 h-9 border border-gold-400/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-400/10 transition-colors flex-shrink-0">
                  <MessageCircle size={15} aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-body text-xs uppercase tracking-wider text-cream-100/60">
                    WhatsApp (24/7 Orders)
                  </span>
                  <span className="font-display text-base text-cream-100 group-hover:text-gold-400 transition-colors">
                    {WHATSAPP_DISPLAY}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                id="visit-email-link"
                aria-label={`Send an email to ${EMAIL_ADDRESS}`}
                className="flex items-center gap-3 group min-h-11 py-1.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                <div className="w-9 h-9 border border-gold-400/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-400/10 transition-colors flex-shrink-0">
                  <Mail size={15} aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-body text-xs uppercase tracking-wider text-cream-100/60">
                    Email
                  </span>
                  <span className="font-body text-sm text-cream-100/85 group-hover:text-gold-400 transition-colors break-all">
                    {EMAIL_ADDRESS}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: dark-styled embedded map */}
          <div className="h-full min-h-[260px] lg:min-h-[420px]">
            <div className="glass-card overflow-hidden h-full min-h-[260px] lg:min-h-[420px]">
              <iframe
                title="Eimaan Maison Location — Katsina, Nigeria"
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                className="min-h-[260px] lg:min-h-[420px]"
                style={{
                  border: 0,
                  filter: 'invert(0.9) hue-rotate(180deg) grayscale(0.3) contrast(0.9)',
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
