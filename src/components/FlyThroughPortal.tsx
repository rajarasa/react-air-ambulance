import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, PlaneTakeoff, ShieldCheck, Timer } from 'lucide-react'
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
  {
    image: 'dedicated-ambulance.jpg',
    tag: '01 · Flying ICU',
    label: 'Dedicated Air Ambulance',
    desc: 'Pressurized flying intensive care unit staffed by critical care physicians and flight paramedics for urgent transfers.',
    chips: ['Ventilator ICU', '24/7 Activation'],
  },
  {
    image: 'intl-transfer.jpg',
    tag: '02 · Repatriation',
    label: 'Cross-Border Transfers',
    desc: 'Seamless bed-to-bed international medical repatriation connecting USA, UK, UAE, Europe & Asia with India.',
    chips: ['Airline Stretcher', 'Medical Escort'],
  },
  {
    image: 'neonatal-pediatric.jpg',
    tag: '03 · Critical Care',
    label: 'Neonatal & ECMO Missions',
    desc: 'Sub-specialty airborne transport with incubators, mobile ECMO circuits, and continuous hemodynamic oversight.',
    chips: ['ECMO Ready', 'NICU Crew'],
  },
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
          gsap.set(peekEl, { scale: 0.9, opacity: 0, clearProps: 'filter' })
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
          { scale: 4.2, opacity: 0, ease: 'power2.in', duration: 0.46 },
          0
        )

        tl.fromTo(bgToEl, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: 'none' }, 0.3)

        tl.fromTo(
          peekEl,
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.34 },
          0.48
        )
      }

      mm.add('(min-width: 768px)', () => setup('+=110%'))
      mm.add('(max-width: 767px)', () => setup('+=65%'))
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const isLight = fromTheme === 'light'

  return (
    <div>
      <div
        ref={containerRef}
        className={`relative z-10 flex min-h-dvh w-full items-center justify-center overflow-hidden select-none ${
          isLight ? 'text-white' : 'bg-obsidian text-white'
        }`}
        style={
          isLight
            ? {
                background:
                  'linear-gradient(180deg, #1E63AD 0%, #4E9AE0 44%, #9BCBF3 78%, #E4F2FD 100%)',
              }
            : undefined
        }
      >
        {/* Continuous Drifting Multi-Layer Cumulus Clouds Across Real Blue Sky */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={img('sky-clouds.jpg')}
            alt=""
            aria-hidden="true"
            className="cloud-drift-slow h-full w-full scale-110 object-cover opacity-65 mix-blend-screen will-change-transform"
            style={{ filter: 'brightness(1.1) contrast(1.06) saturate(1.12)' }}
          />
          <img
            src={img('sky-clouds.jpg')}
            alt=""
            aria-hidden="true"
            className="cloud-drift-fast absolute inset-x-0 bottom-[-8%] h-[62%] w-[125%] max-w-none object-cover opacity-55 mix-blend-lighten will-change-transform"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 25%, transparent 100%)',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 25%, transparent 100%)',
              filter: 'brightness(1.18) contrast(1.04)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E3A6D]/35 via-transparent to-[#0E3A6D]/25" />
        </div>

        {/* Emerging Pathways Bright Daylight Sky Backdrop */}
        <div
          ref={bgToRef}
          className={`pointer-events-none absolute inset-0 opacity-0 ${
            toTheme === 'light' ? 'text-ink' : 'bg-obsidian text-white'
          }`}
          style={
            toTheme === 'light'
              ? {
                  background:
                    'linear-gradient(180deg, #DCEEFF 0%, #F1F7FE 48%, #FAF9F6 100%)',
                }
              : undefined
          }
        >
          <img
            src={img('sky-clouds.jpg')}
            alt=""
            aria-hidden="true"
            className="cloud-drift-slow h-full w-full scale-105 object-cover opacity-35"
            style={{ filter: 'brightness(1.12) saturate(1.08)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E3F0FC]/60 via-white/55 to-[#FAF9F6]/90" />
        </div>

        {/* Subtle Architectural Crosshair */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[1px] w-full bg-white/20" />
          <div className="absolute h-full w-[1px] bg-white/20" />
        </div>

        {/* Next Sector Emerging From Depth — Full Viewport-Balanced Cards */}
        <div
          ref={peekRef}
          className={`pointer-events-none relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-center px-5 pb-10 pt-20 text-center opacity-0 sm:px-8 lg:pb-12 lg:pt-24 ${
            toTheme === 'light' ? 'text-ink' : 'text-white'
          }`}
        >
          <p className="eyebrow mb-2">{eyebrow}</p>
          <p className="mx-auto max-w-4xl font-display text-3xl font-light tracking-[-0.03em] sm:text-5xl">
            {nextTitle}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:gap-6">
            {PEEK_CARDS.map((card) => (
              <div
                key={card.tag}
                className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_18px_46px_rgba(14,58,109,0.12)]"
              >
                <div className="relative h-48 w-full overflow-hidden bg-stone sm:h-52 lg:h-64">
                  <img
                    src={img(card.image)}
                    alt={card.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-crimson shadow-sm">
                    {card.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 text-left lg:p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink lg:text-xl">{card.label}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-warmgrey sm:text-sm">{card.desc}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/10 pt-3">
                    {card.chips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-stone/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
                      >
                        <Check size={10} className="text-crimson" /> {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-ink/10 bg-white/90 px-6 py-4 text-left shadow-sm sm:grid-cols-3 sm:items-center">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold text-ink">
              <Timer size={15} className="shrink-0 text-crimson" /> 18-Min Physician Triage Command
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold text-ink">
              <PlaneTakeoff size={15} className="shrink-0 text-crimson" /> 42 Global &amp; India Dispatch Hubs
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold text-ink">
              <ShieldCheck size={15} className="shrink-0 text-crimson" /> Hospital-Grade Bed-to-Bed Care
            </div>
          </div>
        </div>

        {/* Massive Fly-Through Title Over Drifting Blue Sky */}
        <div
          ref={wordRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-crimson shadow-md">
            REACT AIR AMBULANCE INTERNATIONAL
          </span>
          <h2
            className="font-display font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white drop-shadow-[0_10px_32px_rgba(11,45,88,0.45)]"
            style={{ fontSize: 'clamp(3rem, 12vw, 10.5rem)' }}
          >
            {word}
          </h2>
          <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/95 drop-shadow-[0_2px_10px_rgba(11,45,88,0.55)]">
            USA · UK · UAE · EUROPE · ASIA · GLOBAL
          </p>
        </div>
      </div>
    </div>
  )
}
