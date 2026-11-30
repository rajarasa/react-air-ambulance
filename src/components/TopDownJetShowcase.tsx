import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check, Gauge, PlaneTakeoff, Wind } from 'lucide-react'
import { FLEET, FLEET_INTRO, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'

gsap.registerPlugin(ScrollTrigger)

const CORRIDOR_PASSES = [
  { id: 'del', from: 'HYD', to: 'DEL', route: 'Hyderabad → New Delhi', duration: '02h 10m', aircraft: 'King Air B200', crew: 'Flight Physician + ICU Nurse' },
  { id: 'dxb', from: 'HYD', to: 'DXB', route: 'Hyderabad → Dubai', duration: '03h 45m', aircraft: 'Learjet 45', crew: 'Intensivist + Paramedic' },
  { id: 'lhr', from: 'BOM', to: 'LHR', route: 'Mumbai → London Heathrow', duration: '09h 15m', aircraft: 'Gulfstream', crew: 'Full ICU + ECMO Ready' },
  { id: 'sin', from: 'MAA', to: 'SIN', route: 'Chennai → Singapore', duration: '04h 05m', aircraft: 'Hawker', crew: 'Pediatric / Cardiac ICU' },
]

export default function TopDownJetShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const jetRef = useRef<HTMLDivElement>(null)
  const inflightImgRef = useRef<HTMLImageElement>(null)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [passIdx, setPassIdx] = useState(0)
  const { navigate } = useRouter()

  const active = FLEET[selectedIdx]
  const activePass = CORRIDOR_PASSES[passIdx]

  useEffect(() => {
    const sec = sectionRef.current
    const jet = jetRef.current
    const inflight = inflightImgRef.current
    if (!sec || !jet) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Smooth upward glide + subtle roll of top-down photorealistic jet
      gsap.fromTo(
        jet,
        { y: 90, scale: 0.9, rotate: -2 },
        {
          y: -45,
          scale: 1.05,
          rotate: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            end: 'center 20%',
            scrub: 0.35,
          },
        }
      )

      // Realistic lateral & depth flight glide on the in-flight cumulus clouds photograph
      if (inflight) {
        gsap.fromTo(
          inflight,
          { scale: 1.16, xPercent: -4 },
          {
            scale: 1.02,
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: inflight,
              start: 'top 95%',
              end: 'bottom 10%',
              scrub: 0.35,
            },
          }
        )
      }
    }, sec)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-alabaster py-24 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Eyebrow & Aircraft Selector */}
        <div className="flex flex-col items-start justify-between gap-5 border-b border-ink/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-2">{FLEET_INTRO.eyebrow}</p>
            <p className="max-w-xl text-sm text-warmgrey sm:text-base">{FLEET_INTRO.text}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FLEET.map((f, idx) => (
              <button
                key={f.name}
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-full border px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                  selectedIdx === idx
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/15 bg-white text-warmgrey hover:border-ink/40 hover:text-ink'
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        {/* Split Massive Typography + Clean Feathered Top-Down Jet (Zero Box Edge, Zero Text Overlap) */}
        <div className="relative mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-4">
            <h2
              className="font-display font-light leading-[0.95] tracking-[-0.04em] text-ink"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.6rem)' }}
            >
              Fly in
              <span className="mt-3 block text-sm font-normal leading-relaxed tracking-normal text-warmgrey sm:text-base">
                Dedicated pressurized cabins engineered as flying intensive care units.
              </span>
            </h2>
          </div>

          <div className="relative flex justify-center py-2 lg:col-span-4 lg:py-0">
            <div ref={jetRef} className="relative flex w-full max-w-[340px] justify-center will-change-transform">
              <img
                src={img('topdown-jet-studio.jpg')}
                alt={`${active.name} overhead studio air ambulance jet`}
                className="max-h-[34dvh] w-auto select-none object-contain mix-blend-multiply"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 74% at 50% 50%, #000 45%, transparent 92%)',
                  maskImage: 'radial-gradient(ellipse 68% 74% at 50% 50%, #000 45%, transparent 92%)',
                }}
              />
            </div>
          </div>

          <div className="relative z-10 text-left lg:col-span-4 lg:text-right">
            <p
              className="font-display font-bold leading-[0.95] tracking-[-0.04em] text-ink"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.6rem)' }}
            >
              Critical
              <span className="block text-crimson">Care</span>
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-warmgrey lg:ml-auto lg:max-w-xs">
              {active.cat} · {active.catSub}
            </p>
          </div>
        </div>

        {/* Selected Aircraft Live Specs Card */}
        <div className="mt-12 grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_20px_50px_rgba(17,17,19,0.05)] lg:grid-cols-12">
          <div className="relative h-60 overflow-hidden bg-stone sm:h-72 lg:col-span-5 lg:h-auto">
            <img src={img(active.image)} alt={active.name} className="h-full w-full object-cover" loading="lazy" />
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink shadow-sm">
              0{selectedIdx + 1} · {active.cat}
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <span className="eyebrow">Selected Aircraft</span>
                  <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {active.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-alabaster px-3.5 py-1.5 font-mono text-xs font-bold text-ink">
                    <Gauge size={13} className="text-crimson" /> {active.range}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-alabaster px-3.5 py-1.5 font-mono text-xs font-bold text-ink">
                    <Wind size={13} className="text-crimson" /> {active.speed}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-warmgrey sm:text-base">{active.text}</p>

              <h4 className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink">
                ICU Cabin Configuration
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {active.equipment.map((eq) => (
                  <li key={eq} className="flex items-start gap-2 text-xs text-ink sm:text-sm">
                    <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {eq}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
              <button onClick={() => navigate('/contact')} className="btn-crimson">
                Request {active.name} <ArrowRight size={14} />
              </button>
              <button onClick={() => navigate('/fleet')} className="btn-outline-light">
                Compare Full Fleet
              </button>
            </div>
          </div>
        </div>

        {/* NEW UNIQUE SECTION: Photorealistic In-Flight Motion + Interactive Flight Pass */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-ink/10 bg-obsidian text-white shadow-2xl lg:grid lg:grid-cols-12">
          <div className="relative h-56 overflow-hidden sm:h-72 lg:col-span-7 lg:h-auto lg:min-h-[360px]">
            <img
              ref={inflightImgRef}
              src={img('inflight-jet-clouds.jpg')}
              alt="REACT Air Ambulance jet banking in flight above sunlit clouds"
              className="h-full w-full object-cover will-change-transform"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-obsidian/90 lg:block" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent lg:hidden" />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-obsidian/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" /> Airborne ICU · 41,000 FT
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
            <div>
              <span className="eyebrow">Live Flight Corridor Pass</span>
              <h3 className="mt-1.5 font-display text-xl font-light tracking-tight text-white sm:text-2xl">
                Fly Anywhere. <span className="font-bold">Rapid Dispatch.</span>
              </h3>

              {/* Corridor Switcher */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {CORRIDOR_PASSES.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => setPassIdx(idx)}
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold transition sm:text-[11px] ${
                      passIdx === idx
                        ? 'border-crimson bg-crimson text-white'
                        : 'border-white/15 bg-obsidian-elevated text-silver hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {c.from} → {c.to}
                  </button>
                ))}
              </div>

              {/* Boarding Pass Telemetry Card */}
              <div className="mt-4 rounded-2xl border border-white/15 bg-obsidian-elevated p-4">
                <div className="flex items-center justify-between border-b border-dashed border-white/15 pb-3">
                  <div className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {activePass.from}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-crimson">
                    <span className="h-px w-6 bg-white/25 sm:w-8" />
                    <PlaneTakeoff size={15} />
                    <span className="h-px w-6 bg-white/25 sm:w-8" />
                  </div>
                  <div className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {activePass.to}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div>
                    <div className="text-[10px] uppercase text-silver">Corridor</div>
                    <div className="mt-0.5 font-bold text-white">{activePass.route}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-silver">Est. Flight</div>
                    <div className="mt-0.5 font-bold text-crimson">{activePass.duration}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-silver">Aircraft</div>
                    <div className="mt-0.5 font-bold text-white">{activePass.aircraft}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-silver">Clinical Team</div>
                    <div className="mt-0.5 font-bold text-white">{activePass.crew}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => navigate('/contact')} className="btn-crimson w-full">
                Activate This Flight Corridor <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
