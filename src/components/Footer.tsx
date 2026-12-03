import { MessageCircle } from 'lucide-react'
import { NAV_LINKS } from '../lib/nav'
import { SOCIAL_LINKS, waLink } from '../lib/contact'
import { Link } from '../lib/router'
import { InstagramIcon } from './icons/InstagramIcon'
import { FacebookIcon } from './icons/FacebookIcon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-noir-950 border-t border-gold-400/10 pt-12 pb-20 sm:pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <picture>
              <source srcSet="/eimaan-logo.webp" type="image/webp" />
              <img
                src="/eimaan-logo.png"
                alt="Eimaan Maison"
                width={128}
                height={20}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain opacity-90"
              />
            </picture>
          </div>

          {/* Links — shared page-order navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-2 sm:gap-5" aria-label="Footer navigation">
            {NAV_LINKS.map(l => (
              <Link
                key={l.href}
                to={l.href}
                className="font-body text-xs tracking-widest uppercase text-cream-100/80 hover:text-gold-300 transition-colors min-w-[44px] min-h-11 inline-flex items-center justify-center px-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Eimaan Maison on Instagram (opens in new tab)"
              className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-400 border border-transparent hover:border-gold-400/25 hover:bg-gold-400/5 active:scale-95 transition-[color,background-color,border-color,transform] rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Eimaan Maison on Facebook (opens in new tab)"
              className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-400 border border-transparent hover:border-gold-400/25 hover:bg-gold-400/5 active:scale-95 transition-[color,background-color,border-color,transform] rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Eimaan Maison on WhatsApp (opens in new tab)"
              className="w-11 h-11 flex items-center justify-center text-cream-100/80 hover:text-gold-400 border border-transparent hover:border-gold-400/25 hover:bg-gold-400/5 active:scale-95 transition-[color,background-color,border-color,transform] rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400"
            >
              <MessageCircle size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="gold-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left sm:pr-16">
          <p className="font-body text-xs text-cream-100/75">
            &copy; {year} Eimaan Maison Enterprises · Registered business ·{' '}
            <span className="whitespace-nowrap">BN 9650895</span>
          </p>
          <p className="font-body text-xs text-cream-100/75">
            No. 12 Sabuwar Kasuwa, Katsina, Nigeria
          </p>
        </div>
      </div>
    </footer>
  )
}
