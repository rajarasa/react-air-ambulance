import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface FlyThroughPortalProps {
  word: string
  eyebrow: string
  fromTheme?: 'light' | 'dark'
  toTheme?: 'light' | 'dark'
  nextTitle: string
}

export default function FlyThroughPortal({
  word,
  eyebrow,
  fromTheme = 'light',
  toTheme = 'light',
  nextTitle,
}: FlyThroughPortalProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const bgToRef = useRef<HTMLDivElement>(null)
  const peekRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    const wordEl = wordRef.current
    const bgToEl = bgToRef.current
    const peekEl = peekRef.current
    if (!container || !wordEl || !bgToEl || !peekEl) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const setup = (endDist: string) => {
        const resetPortal = () => {
          gsap.set(wordEl, { scale: 0.9, opacity: 1, clearProps: 'filter' })
          gsap.set(bgToEl, { opacity: 0 })
          gsap.set(peekEl, { scale: 0.84, opacity: 0, clearProps: 'filter' })
        }
        resetPortal()

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: endDist,
            scrub: 0.15,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onLeaveBack: resetPortal,
          },
        })

        tl.fromTo(
          wordEl,
          { scale: 0.9, opacity: 1 },
          { scale: 7.5, opacity: 0, ease: 'power2.in', duration: 0.95 },
          0
        )

        tl.fromTo(bgToEl, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'none' }, 0.35)

        tl.fromTo(
          peekEl,
          { scale: 0.84, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.55 },
          0.42
        )
      }

      mm.add('(min-width: 768px)', () => setup('+=110%'))
      mm.add('(max-width: 767px)', () => setup('+=65%'))
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const fromCls = fromTheme === 'light' ? 'bg-alabaster text-ink' : 'bg-obsidian text-white'
  const toCls = toTheme === 'light' ? 'bg-stone text-ink' : 'bg-obsidian text-white'

  return (
    <div>
      <div
        ref={containerRef}
        className={`relative z-10 flex h-screen w-full items-center justify-center overflow-hidden select-none ${fromCls}`}
      >
      <div ref={bgToRef} className={`pointer-events-none absolute inset-0 opacity-0 ${toCls}`} />

      {/* Architectural Crosshair Lines */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[1px] w-full bg-current opacity-[0.08]" />
        <div className="absolute h-full w-[1px] bg-current opacity-[0.08]" />
      </div>

      {/* Next Sector Emerging From Depth */}
      <div
        ref={peekRef}
        className={`pointer-events-none relative z-10 text-center opacity-0 ${
          toTheme === 'light' ? 'text-ink' : 'text-white'
        }`}
      >
        <p className="eyebrow mb-3">{eyebrow}</p>
        <p className="font-display text-3xl font-light tracking-[-0.03em] sm:text-5xl">{nextTitle}</p>
      </div>

      {/* Massive Fly-Through Title */}
      <div
        ref={wordRef}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 text-center will-change-transform"
      >
        <h2
          className={`font-display font-bold uppercase leading-[0.88] tracking-[-0.04em] ${
            fromTheme === 'light' ? 'text-ink' : 'text-white'
          }`}
          style={{ fontSize: 'clamp(3rem, 12vw, 10.5rem)' }}
        >
          {word}
        </h2>
      </div>
      </div>
    </div>
  )
}
