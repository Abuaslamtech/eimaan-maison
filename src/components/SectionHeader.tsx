import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: ReactNode
  intro?: string
  align?: 'center' | 'left'
  as?: 'h1' | 'h2'
  className?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = 'center',
  as = 'h2',
  className = 'mb-14',
}: SectionHeaderProps) {
  const isCenter = align === 'center'
  const Heading = as

  return (
    <div className={`${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-300 mb-3">
        {eyebrow}
      </p>
      <Heading className="font-display text-4xl md:text-5xl font-light text-cream-100 mb-5 leading-tight text-balance">
        {title}
      </Heading>
      <div className={`gold-divider w-24 ${isCenter ? 'mx-auto' : ''} ${intro ? 'mb-7' : ''}`} />
      {intro && (
        <p
          className={`font-body text-sm md:text-base text-cream-100/80 leading-relaxed max-w-2xl text-balance ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
