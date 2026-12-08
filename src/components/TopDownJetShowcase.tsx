import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Compass,
  Gauge,
  PlaneTakeoff,
  Wind,
} from 'lucide-react'
import { FLEET, FLEET_INTRO, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { MagneticWrap, TelemetryPulse } from './ui'

gsap.registerPlugin(ScrollTrigger)

const CORRIDOR_PASSES = [
  { id: 'jfk', from: 'JFK', to: 'HYD', route: 'New York → Hyderabad', duration: '15h 30m', aircraft: 'Transcontinental ICU', crew: 'Two-Physician ICU + Stretcher' },
  { id: 'dxb', from: 'DXB', to: 'DEL', route: 'Dubai → New Delhi', duration: '03h 30m', aircraft: 'Medium-Range Jet ICU', crew: 'Intensivist + Critical Care Nurse' },
  { id: 'lhr', from: 'LHR', to: 'BOM', route: 'London → Mumbai', duration: '09h 10m', aircraft: 'Extended-Range Cabin ICU', crew: 'Full ICU + ECMO Ready' },
  { id: 'del', from: 'BLR', to: 'DEL', route: 'Bangalore → New Delhi', duration: '02h 35m', aircraft: 'Regional ICU Configuration', crew: 'Emergency Physician + Paramedic' },
]

export default function TopDownJetShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const inflightImgRef = useRef<HTMLImageElement>(null)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [visualView, setVisualView] = useState<'photo' | 'silhouette'>('photo')
  const [passIdx, setPassIdx] = useState(0)
  const { navigate } = useRouter()

  const active = FLEET[selectedIdx]
  const activePass = CORRIDOR_PASSES[passIdx]

  useLayoutEffect(() => {
    const sec = sectionRef.current
    const inflight = inflightImgRef.current
    if (!sec || !inflight) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inflight,
        { scale: 1.14, xPercent: -3.5 },
        {
          scale: 1.02,
          xPercent: 3.5,
          ease: 'none',
          scrollTrigger: {
            trigger: inflight,
            start: 'top 95%',
            end: 'bottom 10%',
            scrub: 0.35,
          },
        }
      )
    }, sec)

    return () => ctx.revert()
  }, [])

  const prevFleet = () => setSelectedIdx((i) => (i - 1 + FLEET.length) % FLEET.length)
  const nextFleet = () => setSelectedIdx((i) => (i + 1) % FLEET.length)

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-alabaster py-20 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Compact Unified Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-1.5 flex items-center gap-2">
              <TelemetryPulse /> {FLEET_INTRO.eyebrow}
            </p>
            <h2
              className="font-display font-light leading-[1.02] tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.4rem)' }}
            >
              Fly in <span className="font-bold text-crimson">Critical Care</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-warmgrey sm:text-sm">
            {FLEET_INTRO.text} Dedicated pressurized cabins engineered as flying intensive care units.
          </p>
        </div>

        {/* Unified Attached Tab Bar + Split Aircraft Showcase Stage (All inside 1 clean frame) */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_24px_60px_rgba(17,17,19,0.06)]">
          {/* Attached Selector Tabs Directly Crowned Atop Showcase Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-stone/60 px-4 py-3 sm:px-6">
            <div className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-1 sm:gap-2 sm:pb-0">
              {FLEET.map((f, idx) => {
                const isSelected = selectedIdx === idx
                return (
                  <button
                    key={f.name}
                    onClick={() => setSelectedIdx(idx)}
                    data-cursor="SELECT"
                    className={`shrink-0 rounded-full border px-3.5 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider transition sm:px-4 sm:text-[11px] ${
                      isSelected
                        ? 'border-ink bg-ink text-white shadow-sm'
                        : 'border-ink/15 bg-white text-warmgrey hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    <span className={isSelected ? 'text-crimson' : 'text-warmgrey/70'}>0{idx + 1} · </span>
                    {f.name}
                  </button>
                )
              })}
            </div>

            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                onClick={prevFleet}
                aria-label="Previous aircraft"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-crimson hover:text-crimson"
              >
                <ArrowLeft size={13} />
              </button>
              <button
                onClick={nextFleet}
                aria-label="Next aircraft"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-crimson hover:text-crimson"
              >
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Unified Active Aircraft Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0.25, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.25, y: -8 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-12"
            >
              {/* Visual Column: Photo + Instant Overhead Blueprint Switch */}
              <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-stone sm:min-h-[340px] lg:col-span-5 lg:min-h-[410px]">
                {visualView === 'photo' ? (
                  <img
                    src={img(active.image)}
                    alt={active.name}
                    className="img-hi-dpi h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-alabaster p-8">
                    <img
                      src={img('topdown-jet-studio.jpg')}
                      alt={`${active.name} overhead silhouette`}
                      className="max-h-[300px] w-auto select-none object-contain mix-blend-multiply"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(ellipse 68% 74% at 50% 50%, #000 48%, transparent 92%)',
                        maskImage: 'radial-gradient(ellipse 68% 74% at 50% 50%, #000 48%, transparent 92%)',
                      }}
                    />
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink shadow-sm">
                  0{selectedIdx + 1} · {active.cat}
                </span>

                {/* Photo / Top-Down Silhouette Switcher */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="inline-flex rounded-full border border-ink/15 bg-white/95 p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setVisualView('photo')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                        visualView === 'photo' ? 'bg-ink text-white' : 'text-warmgrey hover:text-ink'
                      }`}
                    >
                      <Camera size={11} /> Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisualView('silhouette')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                        visualView === 'silhouette' ? 'bg-ink text-white' : 'text-warmgrey hover:text-ink'
                      }`}
                    >
                      <Compass size={11} /> Silhouette
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Telemetry & ICU Cabin Equipment Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
                    <div>
                      <span className="eyebrow">
                        {active.cat} · {active.catSub}
                      </span>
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

                  <h4 className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink">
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

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
                  <MagneticWrap>
                    <button
                      onClick={() => navigate('/contact')}
                      data-cursor="EXPLORE"
                      className="btn-crimson"
                    >
                      Request Medical Guidance <ArrowRight size={14} />
                    </button>
                  </MagneticWrap>
                  <button
                    onClick={() => navigate('/fleet')}
                    data-cursor="VIEW"
                    className="btn-outline-light"
                  >
                    Compare ICU Configurations
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Photorealistic In-Flight Motion + Interactive Live Flight Corridor Pass */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-ink/10 bg-obsidian text-white shadow-2xl lg:grid lg:grid-cols-12">
          <div className="relative h-56 overflow-hidden sm:h-72 lg:col-span-7 lg:h-auto lg:min-h-[360px]">
            <img
              ref={inflightImgRef}
              src={img('inflight-jet-clouds.jpg')}
              alt="REACT Air Ambulance jet banking in flight above sunlit clouds"
              className="img-hi-dpi h-full w-full object-cover will-change-transform"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-obsidian/90 lg:block" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent lg:hidden" />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-obsidian/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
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
                    <div className="text-[10px] uppercase text-silver">ICU Capability</div>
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
              <button onClick={() => navigate('/contact')} data-cursor="EXPLORE" className="btn-crimson w-full">
                Coordinate This Medical Transfer <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
