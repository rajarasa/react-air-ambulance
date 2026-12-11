import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MessageCircle,
  ArrowUpRight,
  Baby,
  BedDouble,
  Check,
  Globe,
  HeartPulse,
  LifeBuoy,
  Package,
  Plane,
  Radio,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'
import {
  OPS_GALLERY,
  PHONE_TEL,
  SERVICE_CATEGORIES_OVERVIEW,
  SERVICES,
  SERVICE_GROUPS,
  SERVICES_INTRO,
  WHATSAPP,
} from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { DepthReveal, Img, SectionHead, TelemetryPulse, TiltCard } from './ui'

gsap.registerPlugin(ScrollTrigger)

const ICONS: Record<string, LucideIcon> = {
  plane: Plane,
  globe: Globe,
  bed: BedDouble,
  stethoscope: Stethoscope,
  heart: HeartPulse,
  baby: Baby,
  package: Package,
  helicopter: LifeBuoy,
  radio: Radio,
}

export default function Services({ compact = false }: { compact?: boolean }) {
  const [group, setGroup] = useState<string>('All')
  const containerRef = useRef<HTMLElement>(null)
  const opsPinRef = useRef<HTMLDivElement>(null)
  const opsTrackRef = useRef<HTMLDivElement>(null)
  const opsProgressRef = useRef<HTMLDivElement>(null)
  const { navigate } = useRouter()
  const list = SERVICES.filter((s) => group === 'All' || s.group === group)

  // Parallax on service cards
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const imgs = container.querySelectorAll<HTMLElement>('[data-svc-parallax]')
      imgs.forEach((imgEl) => {
        gsap.fromTo(
          imgEl,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imgEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [group])

  // Pinned 3-visible-card Horizontal Scroll for Operations In Frame (Desktop >= 768px)
  useLayoutEffect(() => {
    const pinEl = opsPinRef.current
    const trackEl = opsTrackRef.current
    if (!pinEl || !trackEl) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        const getDist = () => Math.max(0, trackEl.scrollWidth - trackEl.parentElement!.clientWidth)
        gsap.to(trackEl, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${Math.max(400, getDist())}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (opsProgressRef.current) {
                opsProgressRef.current.style.transform = `scaleX(${self.progress})`
              }
            },
          },
        })
      })
    }, opsPinRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={containerRef} className="relative z-10 bg-[#FAF9F6] py-20 text-ink lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Header + Telemetry */}
        <div className="grid items-end gap-8 border-b border-ink/10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow={SERVICES_INTRO.eyebrow}
              title={SERVICES_INTRO.title}
              text={SERVICES_INTRO.text}
            />
          </div>
          <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-ink/10 bg-white lg:col-span-5">
            {SERVICES_INTRO.stats.map((s, idx) => (
              <div key={s.v} className={`p-4 sm:p-5 ${idx < 2 ? 'border-r border-ink/10' : ''}`}>
                <div className="font-display text-2xl font-bold text-ink sm:text-3xl">{s.k}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-warmgrey">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Core Service Category Pillars */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SERVICE_CATEGORIES_OVERVIEW.map((cat) => {
            const activeCat = group === cat.group
            return (
              <button
                key={cat.group}
                type="button"
                onClick={() => setGroup(activeCat ? 'All' : cat.group)}
                data-cursor="SELECT"
                className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition sm:p-6 ${
                  activeCat
                    ? 'border-crimson bg-white shadow-[0_14px_34px_rgba(200,30,30,0.08)]'
                    : 'border-ink/10 bg-white hover:border-ink/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-crimson">
                      {cat.num} · {cat.group}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-warmgrey">
                      {activeCat ? 'Active Filter' : 'Filter Category'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink sm:text-xl">
                    {cat.headline}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-warmgrey sm:text-sm">{cat.description}</p>
                </div>
                <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-3">
                  {cat.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 font-mono text-[11px] font-medium text-ink">
                      <Check size={12} className="shrink-0 text-crimson" /> {h}
                    </li>
                  ))}
                </ul>
              </button>
            )
          })}
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['All', ...SERVICE_GROUPS].map((g) => (
              <button
                key={g}
                onClick={() => setGroup(g)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition sm:px-5 sm:text-xs ${
                  group === g
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/15 bg-white text-warmgrey hover:border-ink/40 hover:text-ink'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {!compact && (
              <button onClick={() => navigate('/services')} className="btn-outline-light">
                All 14 Services <ArrowUpRight size={14} />
              </button>
            )}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-attention inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600 bg-emerald-600 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-emerald-700"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
            <a href={PHONE_TEL} className="btn-crimson">
              Medical Coordination →
            </a>
          </div>
        </div>

        {/* Service Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Plane
            return (
              <DepthReveal key={s.slug} delay={(i % 3) * 0.04}>
                <TiltCard
                  onClick={() => navigate(`/services/${s.slug}`)}
                  dataCursor="VIEW"
                  className="card-light group flex h-full cursor-pointer flex-col overflow-hidden transition-colors duration-300 hover:border-crimson/50"
                >
                  <div className="relative h-52 overflow-hidden bg-alabaster">
                    <div data-svc-parallax className="-mt-[5%] h-[115%] w-full will-change-transform">
                      <Img name={s.image} alt={s.title} className="h-full w-full" fallback={s.group} />
                    </div>
                    <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                      <TelemetryPulse />
                      <span>{s.n} · {s.group}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-crimson/25 bg-crimson/10 text-crimson">
                          <Icon size={18} />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warmgrey">
                          FLYING ICU MODULE
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold leading-snug text-ink">{s.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-warmgrey">{s.text}</p>
                      <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-ink sm:text-sm">
                            <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-ink/10 pt-4">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink transition group-hover:text-crimson">
                        Learn More <ArrowUpRight size={14} className="text-crimson" />
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate('/contact')
                        }}
                        className="rounded-full border border-ink/15 bg-stone/70 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink transition hover:border-crimson hover:bg-crimson hover:text-white"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </DepthReveal>
            )
          })}
        </div>
      </div>

      {/* Operations In Frame — 3 Cards Visible at a Time, Pinned Left-to-Right Scroll on Desktop, Swipe Snap on Mobile */}
      <div className="mt-20 border-t border-ink/10">
        <div
          ref={opsPinRef}
          data-ops-pin
          className="mx-auto flex min-h-[auto] max-w-[1440px] flex-col justify-center px-4 py-14 sm:px-6 md:h-dvh md:pb-10 md:pt-20"
        >
          <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-1.5">{OPS_GALLERY.eyebrow}</p>
              <h2 className="font-display text-2xl font-light tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem]">
                {OPS_GALLERY.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs text-warmgrey sm:text-sm">{OPS_GALLERY.text}</p>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-warmgrey">
                SCROLL HORIZONTALLY
              </span>
              <div className="h-0.5 w-28 overflow-hidden bg-ink/15">
                <div
                  ref={opsProgressRef}
                  className="h-full w-full origin-left bg-crimson"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>

          {/* Overflow Clip Container Showing Exactly 3 Cards on Desktop; Snap Swipe on Mobile */}
          <div className="overflow-x-auto pb-4 md:overflow-hidden md:pb-0 snap-x snap-mandatory">
            <div ref={opsTrackRef} data-ops-track className="flex gap-5 will-change-transform md:gap-6">
              {OPS_GALLERY.items.map((g, i) => (
                <div
                  key={g.label}
                  data-ops-card
                  className="card-light group relative w-[80vw] shrink-0 snap-start overflow-hidden sm:w-[46vw] md:w-[calc((100%-3rem)/3)]"
                >
                  <Img
                    name={g.image}
                    alt={g.label}
                    className="aspect-[4/5] max-h-[48dvh] w-full transition duration-500 group-hover:scale-105"
                    fallback={g.label}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent p-5 pt-14 text-white">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                      0{i + 1} · LIVE OPS
                    </div>
                    <div className="mt-1 font-display text-xl font-bold">{g.label}</div>
                    <div className="text-xs text-silver">{g.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
