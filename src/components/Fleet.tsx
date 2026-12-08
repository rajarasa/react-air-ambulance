import { ArrowRight, Check, Gauge, Wind } from 'lucide-react'
import { FLEET, FLEET_INTRO } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { DepthReveal, Img, SectionHead } from './ui'

export default function Fleet() {
  const { navigate } = useRouter()

  return (
    <section id="fleet-list" className="relative z-10 bg-stone py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <SectionHead eyebrow={FLEET_INTRO.eyebrow} title={FLEET_INTRO.title} text={FLEET_INTRO.text} />

        <div className="grid gap-8">
          {FLEET.map((a, idx) => (
            <DepthReveal key={a.name}>
              <article className="card-light grid overflow-hidden lg:grid-cols-12">
                <div className="relative h-64 bg-alabaster lg:col-span-5 lg:h-auto lg:min-h-[380px]">
                  <Img name={a.image} alt={a.name} className="h-full w-full" fallback={a.name} />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink shadow-sm">
                    0{idx + 1} · {a.cat}
                  </span>
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                      <div>
                        <span className="eyebrow">{a.cat} Operations</span>
                        <p className="text-xs text-warmgrey">{a.catSub}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-alabaster px-3 py-1 font-mono text-xs font-bold text-ink">
                          <Gauge size={13} className="text-crimson" /> {a.range}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-alabaster px-3 py-1 font-mono text-xs font-bold text-ink">
                          <Wind size={13} className="text-crimson" /> {a.speed}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-bold text-ink">{a.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-warmgrey sm:text-base">{a.text}</p>
                    <ul className="mt-5 grid gap-2 border-t border-ink/10 pt-5 sm:grid-cols-2">
                      {a.equipment.map((eq) => (
                        <li key={eq} className="flex items-start gap-2 text-xs text-ink sm:text-sm">
                          <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {eq}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 border-t border-ink/10 pt-5">
                    <button onClick={() => navigate('/contact')} className="btn-crimson">
                      Discuss Clinical Fit <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </DepthReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
