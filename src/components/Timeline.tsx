import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, HeartPulse, PhoneCall, Plane, PlaneTakeoff } from 'lucide-react'
import { PROCESS } from '../data/content'
import { TelemetryPulse } from './ui'

gsap.registerPlugin(ScrollTrigger)

const STEP_META = [
  { icon: PhoneCall, metric: '< 60 SEC TRIAGE', tag: 'COMMAND DESK' },
  { icon: PlaneTakeoff, metric: 'CREW & AIRCRAFT', tag: 'DISPATCH' },
  { icon: HeartPulse, metric: 'AIRBORNE ICU', tag: 'IN FLIGHT' },
  { icon: Building2, metric: 'BEDSIDE HANDOVER', tag: 'ARRIVAL' },
]

export default function Timeline() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const jetRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useLayoutEffect(() => {
    const pinEl = pinRef.current
    const trackEl = trackRef.current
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
            end: () => `+=${Math.max(520, getDist() * 1.15)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${p})`
              }
              if (jetRef.current) {
                jetRef.current.style.left = `${(p * 100).toFixed(2)}%`
              }
              setActiveStep(Math.min(3, Math.floor(p * 3.99)))
            },
          },
        })
      })
    }, pinRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="process" className="relative z-10 overflow-hidden border-t border-ink/10 bg-alabaster text-ink">
      <div
        ref={pinRef}
        className="mx-auto flex min-h-[auto] max-w-[1440px] flex-col justify-center px-4 py-14 sm:px-6 md:h-dvh md:py-16"
      >
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-1.5">{PROCESS.eyebrow}</p>
            <h2 className="font-display text-3xl font-light leading-[1.06] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
              {PROCESS.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-warmgrey sm:text-sm">
              {PROCESS.text}
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink shadow-sm md:inline-flex">
            <TelemetryPulse />
            <span>STAGE 0{activeStep + 1} / 04 · SCROLL TO ADVANCE</span>
          </div>
        </div>

        {/* Horizontal Flight-Corridor Progress Track with Gliding Jet (No Rings) */}
        <div className="relative mb-6 hidden md:block">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-gradient-to-r from-ink via-crimson to-crimson"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <div
            ref={jetRef}
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-none"
            style={{ left: '0%' }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-crimson/30 bg-white text-crimson shadow-md">
              <Plane size={16} className="rotate-45" />
            </span>
          </div>
        </div>

        {/* Left-to-Right Horizontal Scrolling Cards */}
        <div className="overflow-x-auto pb-4 md:overflow-hidden md:pb-0 snap-x snap-mandatory">
          <div ref={trackRef} className="flex gap-5 will-change-transform md:gap-6">
            {PROCESS.steps.map((s, idx) => {
              const active = idx === activeStep
              const meta = STEP_META[idx] ?? STEP_META[0]
              const Icon = meta.icon
              return (
                <article
                  key={s.step}
                  className={`flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-3xl border p-5 transition-all duration-300 sm:w-[410px] sm:p-6 lg:w-[440px] ${
                    active
                      ? 'border-crimson bg-white shadow-[0_20px_50px_rgba(11,29,58,0.1)]'
                      : 'border-ink/10 bg-white/85 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors ${
                          active
                            ? 'border-crimson bg-crimson text-white'
                            : 'border-ink/10 bg-stone text-ink'
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                          active ? 'bg-crimson text-white' : 'bg-stone text-warmgrey'
                        }`}
                      >
                        0{idx + 1} · {meta.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-warmgrey sm:text-base">{s.text}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]">
                    <span className={active ? 'text-crimson' : 'text-warmgrey'}>{meta.metric}</span>
                    <span className="text-ink/40">STEP 0{idx + 1}</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
