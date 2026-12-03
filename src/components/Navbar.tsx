import { useState, useEffect, useRef, useMemo } from 'react'
import { Menu, X, ChevronUp, ShoppingBag } from 'lucide-react'
import { NAV_LINKS } from '../lib/nav'
import { waLink } from '../lib/contact'
import { Link, useRouter } from '../lib/router'
import { useCart } from '../lib/cart'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  const { path } = useRouter()
  const { count, isOpen: cartOpen, open: openCart } = useCart()
  const stickyBarVisible = count > 0 && !cartOpen && path !== '/checkout'

  const toggleRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)

  const sectionIds = useMemo(
    () => NAV_LINKS.filter(l => l.href.startsWith('/#')).map(l => l.id),
    []
  )
  const activeId = useActiveSection(path === '/' ? sectionIds : [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setShowTop(window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = ''
      if (wasOpenRef.current) {
        toggleRef.current?.focus()
        wasOpenRef.current = false
      }
      return
    }

    wasOpenRef.current = true
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      firstFocusable?.focus()
    }, 10)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !drawerRef.current) return

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        )
      )
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="navbar"
        aria-label="Primary navigation"
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,padding,border-color] duration-300 ${
          scrolled || open
            ? 'bg-noir-900/95 backdrop-blur-xl border-b border-gold-400/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <Link
            to="/"
            aria-label="Eimaan Maison Home"
            className="flex items-center gap-3 group min-h-11 shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded-sm"
          >
            <picture>
              <source srcSet="/eimaan-logo.webp" type="image/webp" />
              <img
                src="/eimaan-logo.png"
                alt="Eimaan Maison wordmark"
                width={257}
                height={40}
                decoding="async"
                className="h-8 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-75"
              />
            </picture>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map(l => {
              const isActive = l.href === '/shop' ? path === '/shop' : path === '/' && activeId === l.id
              return (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-body text-xs font-medium tracking-widest uppercase transition-colors duration-200 hover-line focus-visible:outline-none focus-visible:text-gold-400 focus-visible:ring-1 focus-visible:ring-gold-400/50 rounded-sm px-1 py-2 ${
                      isActive ? 'text-gold-400' : 'text-cream-100/85 hover:text-gold-400'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA + Cart */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              id="nav-cart-btn"
              onClick={openCart}
              aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-cream-100/90 hover:text-gold-400 border border-gold-400/25 hover:border-gold-400/50 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-gold-400 text-noir-900 font-body text-[11px] font-semibold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-cta"
              aria-label="Chat with Eimaan Maison on WhatsApp (opens in new tab)"
              className="btn-gold text-xs"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Mobile cart + menu toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              id="mobile-cart-btn"
              onClick={openCart}
              aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
              className="relative text-gold-400 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 active:scale-95 transition-transform"
            >
              <ShoppingBag size={21} aria-hidden="true" />
              {count > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-400 text-noir-900 font-body text-[10px] font-semibold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              ref={toggleRef}
              id="mobile-menu-toggle"
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => setOpen(o => !o)}
              className="text-gold-400 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 active:scale-95 transition-transform"
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer panel */}
        {open && (
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="relative z-50 lg:hidden bg-noir-900 border-t border-gold-400/15 px-6 py-6 flex flex-col gap-1 shadow-2xl animate-fade-in-up"
          >
            {NAV_LINKS.map(l => {
              const isActive = l.href === '/shop' ? path === '/shop' : path === '/' && activeId === l.id
              return (
                <Link
                  key={l.href}
                  to={l.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={`font-body text-sm tracking-widest uppercase transition-colors min-h-11 flex items-center py-3 focus-visible:outline-none focus-visible:text-gold-400 ${
                    isActive ? 'text-gold-400' : 'text-cream-100/90 hover:text-gold-400'
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
            <div className="pt-4 mt-2 border-t border-gold-400/15">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Eimaan Maison on WhatsApp (opens in new tab)"
                className="btn-gold w-full text-xs"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Back to top */}
      {showTop && (
        <button
          id="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed right-4 sm:right-8 z-40 w-11 h-11 items-center justify-center bg-gold-400 text-noir-900 shadow-lg hover:bg-gold-300 transition-[transform,background-color,bottom] duration-200 hover:-translate-y-1 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-noir-900 focus-visible:ring-gold-400 ${
            stickyBarVisible ? 'hidden sm:flex sm:bottom-8' : 'flex bottom-6 sm:bottom-8'
          }`}
        >
          <ChevronUp size={18} aria-hidden="true" />
        </button>
      )}
    </>
  )
}
