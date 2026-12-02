import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { img } from '../data/content'

/**
 * 60fps subtle 3D perspective tilt wrapper on pointer-fine devices.
 */
export function TiltCard({
  children,
  className = '',
  onClick,
  dataCursor,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  dataCursor?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    const rx = (-py * 5.2).toFixed(2)
    const ry = (px * 6.2).toFixed(2)
    el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`
  }

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor={dataCursor}
      style={{ transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}

export function TelemetryPulse() {
  return (
    <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
      <span className="telemetry-wave w-[2px] h-2 bg-crimson rounded-full" style={{ animationDelay: '0s' }} />
      <span className="telemetry-wave w-[2px] h-3 bg-crimson rounded-full" style={{ animationDelay: '0.22s' }} />
      <span className="telemetry-wave w-[2px] h-1.5 bg-crimson rounded-full" style={{ animationDelay: '0.45s' }} />
    </span>
  )
}

/**
 * Subtle magnetic spring pull (max ~6px) on pointer-fine desktop devices for primary CTAs.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = '',
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const dx = Math.max(-7, Math.min(7, (e.clientX - (r.left + r.width / 2)) * strength))
    const dy = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * strength))
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`
  }

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)'
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}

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
