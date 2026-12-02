export interface NavLink {
  label: string
  href: string
  id: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Shop',         href: '/shop',          id: 'shop' },
  { label: 'About',        href: '/#about',        id: 'about' },
  { label: 'Skincare',     href: '/#skincare',     id: 'skincare' },
  { label: 'Consultation', href: '/#consultation', id: 'consultation' },
  { label: 'Fragrance',    href: '/#fragrance',    id: 'fragrance' },
  { label: 'Gifting',      href: '/#gifting',      id: 'gifting' },
  { label: 'Visit Us',     href: '/#visit',        id: 'visit' },
  { label: 'FAQ',          href: '/#faq',          id: 'faq' },
]
