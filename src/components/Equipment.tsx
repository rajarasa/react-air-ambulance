import { useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { EQUIPMENT, EQUIPMENT_INTRO as E, EXTRA_EQUIPMENT, PHONE_DISPLAY, PHONE_TEL, WHY, type EquipmentItem } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { DepthReveal, Img, SectionHead } from './ui'

export default function Equipment() {
  const f = E.featured
  const [selectedDevice, setSelectedDevice] = useState<EquipmentItem | null>(null)
  const { navigate } = useRouter()

  return (
    <section id="equipment-catalog" className="relative z-10 bg-alabaster py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <SectionHead eyebrow={E.eyebrow} title={E.title} text={E.text} />

        <div className="mb-10 flex flex-wrap gap-2">
          {E.badges.map((b) => (
            <span key={b} className="tag-light">
              {b}
            </span>
          ))}
        </div>

        {/* Featured Respiratory System */}
        <DepthReveal>
          <article className="card-light grid overflow-hidden lg:grid-cols-12">
            <div className="relative h-64 bg-stone lg:col-span-5 lg:h-auto">
              <Img name={f.image} alt={f.title} className="h-full w-full" fallback={f.title} />
              <span className="absolute left-4 top-4 rounded-full bg-crimson px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                {f.tag}
              </span>
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-warmgrey">{f.sub}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{f.title}</h3>
                <p className="mt-1 font-mono text-xs font-bold text-crimson">{f.brands}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-ink/10 pt-5 sm:grid-cols-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={15} className="mt-0.5 shrink-0 text-crimson" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-ink/10 pt-5">
                <button onClick={() => navigate('/contact')} className="btn-crimson">
                  Request Flying ICU Dispatch <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </article>
        </DepthReveal>

        {/* 7 Hospital-Grade ICU Devices (Clickable Modals) */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EQUIPMENT.map((e, i) => (
            <DepthReveal key={e.id} delay={(i % 3) * 0.06}>
              <article
                onClick={() => setSelectedDevice(e)}
                className="card-light group flex h-full cursor-pointer flex-col overflow-hidden transition hover:border-crimson/50"
              >
                <Img name={e.image} alt={e.name} className="h-48 w-full bg-white object-contain p-3" fallback={e.cat} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className="font-bold text-crimson">{e.cat}</span>
                      <span className="text-warmgrey">{e.brand}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink">{e.name}</h3>
                    <p className="text-xs font-medium text-warmgrey">{e.sub}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-sm text-warmgrey">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition group-hover:text-crimson">
                    Inspect Device Specs →
                  </span>
                </div>
              </article>
            </DepthReveal>
          ))}
        </div>

        {/* Extra Systems & 47+ Banner */}
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {EXTRA_EQUIPMENT.map((x) => (
            <div key={x} className="card-stone flex items-start gap-3 p-4 text-sm font-medium text-ink">
              <Check size={15} className="mt-0.5 shrink-0 text-crimson" /> {x}
            </div>
          ))}
        </div>

        <DepthReveal className="mt-10">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-obsidian p-7 text-white shadow-lg sm:p-10 md:flex-row md:items-center">
            <div className="shrink-0 border-b border-white/15 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-8">
              <div className="font-display text-5xl font-extrabold text-crimson sm:text-6xl">{E.devices}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                Devices On Board
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white">ICU-Level Care in the Sky</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver sm:text-base">{E.closing}</p>
            </div>
          </div>
        </DepthReveal>

        {/* Why Choose REACT */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <SectionHead eyebrow={WHY.eyebrow} title={WHY.title} text={WHY.text} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {WHY.items.map(([t, d], i) => (
              <DepthReveal key={t} delay={(i % 4) * 0.05}>
                <div className="card-light flex h-full flex-col justify-between p-6 transition hover:border-crimson/50">
                  <div>
                    <div className="font-mono text-xs font-bold text-crimson">0{i + 1}</div>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-warmgrey">{d}</p>
                  </div>
                </div>
              </DepthReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Equipment Detail Modal */}
      {selectedDevice && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDevice(null)}
        >
          <div
            className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl border border-ink/15 bg-white text-ink shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedDevice(null)}
              aria-label="Close equipment details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm hover:bg-ink hover:text-white"
            >
              <X size={16} />
            </button>
            <div className="flex items-center justify-center bg-alabaster p-6 md:col-span-5">
              <Img name={selectedDevice.image} alt={selectedDevice.name} className="max-h-56 w-full object-contain" />
            </div>
            <div className="p-6 sm:p-8 md:col-span-7">
              <span className="eyebrow">{selectedDevice.cat} · {selectedDevice.brand}</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">{selectedDevice.name}</h3>
              <p className="text-xs text-warmgrey">{selectedDevice.sub}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink">
                {selectedDevice.hotspot.zone}
              </p>
              <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm text-ink">
                {selectedDevice.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={PHONE_TEL} className="btn-crimson !py-2.5">
                  Call {PHONE_DISPLAY}
                </a>
                <button
                  onClick={() => {
                    setSelectedDevice(null)
                    navigate('/contact')
                  }}
                  className="btn-outline-light !py-2.5"
                >
                  Book Mission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
