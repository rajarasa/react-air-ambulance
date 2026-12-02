import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check, Eye, Layers } from 'lucide-react'
import { EQUIPMENT, EQUIPMENT_INTRO, EXTRA_EQUIPMENT, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { TelemetryPulse, TiltCard } from './ui'

gsap.registerPlugin(ScrollTrigger)

export default function XRayCabinCutaway() {
  const containerRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState(EQUIPMENT[0].id)
  const [viewMode, setViewMode] = useState<'xray' | 'exterior'>('xray')
  const { navigate } = useRouter()

  const active = EQUIPMENT.find((e) => e.id === selectedId) ?? EQUIPMENT[0]

  useLayoutEffect(() => {
    const container = containerRef.current
    const stage = stageRef.current
    if (!container || !stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.94, y: 28 },
        {
          scale: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            end: 'top 25%',
            scrub: 0.5,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="equipment"
      ref={containerRef}
      className="relative z-10 bg-obsidian py-24 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2.5">See Through It · {EQUIPMENT_INTRO.eyebrow}</p>
            <h2 className="font-display text-3xl font-light leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              Every Aircraft is a <span className="font-bold">Flying ICU</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-silver sm:text-base">{EQUIPMENT_INTRO.text}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setViewMode('xray')}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                viewMode === 'xray'
                  ? 'border-crimson bg-crimson text-white'
                  : 'border-white/20 bg-obsidian-elevated text-silver hover:text-white'
              }`}
            >
              <Eye size={14} /> X-Ray ICU Cutaway
            </button>
            <button
              onClick={() => setViewMode('exterior')}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                viewMode === 'exterior'
                  ? 'border-white bg-white text-obsidian'
                  : 'border-white/20 bg-obsidian-elevated text-silver hover:text-white'
              }`}
            >
              <Layers size={14} /> Exterior Fuselage
            </button>
          </div>
        </div>

        {/* Clean Uncluttered Cutaway Stage + Active Device Selector */}
        <div ref={stageRef} className="mt-8 grid gap-7 lg:grid-cols-12 will-change-transform">
          <div className="min-w-0 rounded-3xl border border-white/15 bg-[#121216] p-4 sm:p-5 lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-white">
              <img
                src={img('dedicated-ambulance.jpg')}
                alt="REACT Air Ambulance exterior aircraft"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  viewMode === 'exterior' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <img
                src={img('flying-icu-standard.jpg')}
                alt="REACT Flying ICU cabin interior cutaway showing 7 medical systems"
                className={`h-full w-full object-contain transition-opacity duration-500 ${
                  viewMode === 'xray' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                Select Onboard System to Inspect Specs
              </p>
              <div className="flex flex-wrap gap-2">
                {EQUIPMENT.map((item, idx) => {
                  const isActive = item.id === active.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setViewMode('xray')
                        setSelectedId(item.id)
                      }}
                      className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition ${
                        isActive
                          ? 'border-crimson bg-crimson text-white font-bold'
                          : 'border-white/15 bg-obsidian text-silver hover:border-white/40 hover:text-white'
                      }`}
                    >
                      0{idx + 1} · {item.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <TiltCard className="flex min-w-0 flex-col justify-between rounded-3xl border border-white/15 bg-obsidian-elevated p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-2 font-bold text-crimson">
                  <TelemetryPulse /> {active.cat}
                </span>
                <span className="text-silver">{active.brand}</span>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white">
                <img src={img(active.image)} alt={active.name} className="h-44 w-full object-contain p-3" />
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                {active.hotspot.zone}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">{active.name}</h3>
              <p className="text-xs font-medium text-silver">{active.sub}</p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-white/90">
                {active.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <button onClick={() => navigate('/equipment')} className="btn-outline-dark w-full">
                Full 47+ Devices Catalogue <ArrowRight size={14} />
              </button>
              <button onClick={() => navigate('/contact')} className="btn-crimson w-full">
                Book Flying ICU Mission
              </button>
            </div>
          </TiltCard>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="grid gap-3 md:col-span-7">
            {EXTRA_EQUIPMENT.map((x) => (
              <div
                key={x}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-obsidian-elevated p-4 text-sm text-silver"
              >
                <Check size={15} className="mt-0.5 shrink-0 text-crimson" /> {x}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 rounded-2xl border border-white/10 bg-obsidian-elevated p-6 md:col-span-5">
            <div className="font-display text-5xl font-extrabold text-crimson">{EQUIPMENT_INTRO.devices}</div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white">Devices On Board</div>
              <p className="mt-1 text-xs leading-relaxed text-silver">
                Adult, pediatric &amp; neonatal DGCA-compatible ICU equipment ready 24/7.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
