import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { img } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

interface FlyThroughPortalProps {
  word: string
  eyebrow: string
  fromTheme?: 'light' | 'dark'
  toTheme?: 'light' | 'dark'
  nextTitle: string
}

const PEEK_CARDS = [
  { image: 'dedicated-ambulance.jpg', tag: '01 · Flying ICU', label: 'Dedicated Air Ambulance' },
  { image: 'intl-transfer.jpg', tag: '02 · Repatriation', label: 'Cross-Border Transfers' },
  { image: 'neonatal-pediatric.jpg', tag: '03 · Critical Care', label: 'Neonatal & ECMO Missions' },
]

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
          gsap.set(peekEl, { scale: 0.88, opacity: 0, clearProps: 'filter' })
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
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.55 },
          0.42
        )
      }

      mm.add('(min-width: 768px)', () => setup('+=110%'))
      mm.add('(max-width: 767px)', () => setup('+=65%'))
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const fromCls = fromTheme === 'light' ? 'bg-[#FAF8F4] text-ink' : 'bg-obsidian text-white'
  const toCls = toTheme === 'light' ? 'bg-[#F8F6F1] text-ink' : 'bg-obsidian text-white'

  return (
    <div>
      <div
        ref={containerRef}
        className={`relative z-10 flex h-screen w-full items-center justify-center overflow-hidden select-none ${fromCls}`}
      >
        {/* Bright Atmospheric Sunlit Sky Backdrop */}
        <img
          src={img('sky-clouds.jpg')}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          style={{ filter: 'brightness(1.18) saturate(1.05)' }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              fromTheme === 'light'
                ? 'radial-gradient(circle at 50% 45%, rgba(250,248,244,0.45) 0%, rgba(250,248,244,0.88) 80%)'
                : 'radial-gradient(circle at 50% 45%, rgba(10,10,12,0.5) 0%, rgba(10,10,12,0.92) 80%)',
          }}
        />

        <div ref={bgToRef} className={`pointer-events-none absolute inset-0 opacity-0 ${toCls}`}>
          <img
            src={img('inflight-jet-clouds.jpg')}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
            style={{ filter: 'brightness(1.22)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/85 via-[#FAF8F4]/70 to-[#FAF8F4]/95" />
        </div>

        {/* Architectural Crosshair Lines */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[1px] w-full bg-current opacity-[0.07]" />
          <div className="absolute h-full w-[1px] bg-current opacity-[0.07]" />
        </div>

        {/* Next Sector Emerging From Depth With Visual Mission Cards */}
        <div
          ref={peekRef}
          className={`pointer-events-none relative z-10 mx-auto w-full max-w-5xl px-6 text-center opacity-0 ${
            toTheme === 'light' ? 'text-ink' : 'text-white'
          }`}
        >
          <p className="eyebrow mb-2.5">{eyebrow}</p>
          <p className="font-display text-3xl font-light tracking-[-0.03em] sm:text-5xl">{nextTitle}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PEEK_CARDS.map((card) => (
              <div
                key={card.tag}
                className="overflow-hidden rounded-2xl border border-ink/10 bg-white/95 shadow-[0_14px_34px_rgba(17,17,19,0.08)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-stone">
                  <img
                    src={img(card.image)}
                    alt={card.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 text-left">
                  <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-crimson">
                    {card.tag}
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-ink">{card.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Massive Fly-Through Title */}
        <div
          ref={wordRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/90 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-crimson shadow-sm">
            REACT AIR AMBULANCE INTERNATIONAL
          </span>
          <h2
            className={`font-display font-bold uppercase leading-[0.88] tracking-[-0.04em] ${
              fromTheme === 'light' ? 'text-ink drop-shadow-sm' : 'text-white'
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
