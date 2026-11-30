import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { img } from '../data/content'

/**
 * Safe Framer-based Z-depth card reveal. Never waits on GSAP pin offsets or traps
 * inner-page content at opacity 0.
 */
export function DepthReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: {
  children: ReactNode
  delay?: number
  immediate?: boolean
  className?: string
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Img({
  name,
  alt,
  className = '',
  fallback,
  dark = false,
}: {
  name: string
  alt: string
  className?: string
  fallback?: string
  dark?: boolean
}) {
  const [bad, setBad] = useState(false)
  if (bad || !name) {
    return (
      <div
        className={`flex items-center justify-center font-display text-sm font-bold uppercase tracking-wider ${
          dark ? 'bg-obsidian-elevated text-silver' : 'bg-stone text-ink'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallback ?? alt}
      </div>
    )
  }
  return <img src={img(name)} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

export function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
  dark = false,
}: {
  eyebrow: string
  title: string
  text?: string
  center?: boolean
  dark?: boolean
}) {
  return (
    <DepthReveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className={`h2 ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-silver' : 'text-warmgrey'}`}>
          {text}
        </p>
      )}
    </DepthReveal>
  )
}
