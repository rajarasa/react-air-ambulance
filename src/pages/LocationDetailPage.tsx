import { useParams } from 'react-router-dom'
import { ArrowLeft, Check, Globe2, PhoneCall } from 'lucide-react'
import { FLEET, LOCATIONS, PHONE_DISPLAY, PHONE_TEL, findLocationBySlug } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import PageBanner from './PageBanner'
import Contact from '../components/Contact'

export default function LocationDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const { navigate } = useRouter()
  const loc = findLocationBySlug(slug)
  const otherLocs = LOCATIONS.filter((l) => l.slug !== loc.slug).slice(0, 6)

  return (
    <>
      <PageBanner
        eyebrow={`${loc.category} Evacuation Corridor · ${loc.airport}`}
        title={loc.title}
        subtitle={loc.summary}
        routeLabel={loc.city.toUpperCase()}
      />

      <section className="relative z-10 bg-stone py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="card-light p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                <span className="eyebrow">Operations Telemetry</span>
                <span className="rounded-full bg-crimson px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  {loc.responseTime}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-ink/10 bg-alabaster p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-warmgrey">Airport Hub</div>
                  <div className="mt-1 font-display text-sm font-bold text-ink">{loc.airport}</div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-alabaster p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-warmgrey">Coordinates</div>
                  <div className="mt-1 font-mono text-sm font-bold text-ink">
                    {loc.lat.toFixed(2)}°N, {loc.lon.toFixed(2)}°E
                  </div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-alabaster p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-warmgrey">Mission Standard</div>
                  <div className="mt-1 font-display text-sm font-bold text-ink">Doctor-Led Flying ICU</div>
                </div>
              </div>

              <h2 className="mt-8 font-display text-xl font-bold text-ink">
                Coordinating Tertiary Hospitals in {loc.city}
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {loc.hospitals.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-ink">
                    <Check size={14} className="shrink-0 text-crimson" /> {h}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-ink/10 pt-5">
                <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
                  <PhoneCall size={14} /> Activate {loc.city} Transfer · {PHONE_DISPLAY}
                </a>
                <button onClick={() => navigate('/#coverage')} className="btn-outline-light">
                  <ArrowLeft size={14} /> 3D Global Globe
                </button>
              </div>
            </div>

            <div className="card-obsidian p-6 text-white sm:p-8 lg:col-span-5">
              <span className="eyebrow">Ready Aircraft</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Available Fleet for {loc.city}
              </h3>
              <ul className="mt-5 space-y-3">
                {FLEET.map((f) => (
                  <li key={f.name} className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                    <div>
                      <div className="font-bold text-white">{f.name}</div>
                      <div className="text-xs text-silver">{f.catSub}</div>
                    </div>
                    <span className="font-mono text-xs text-crimson">{f.range}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 border-t border-ink/10 pt-12">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              <Globe2 size={15} className="text-crimson" /> Other Active Evacuation Locations
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {otherLocs.map((o) => (
                <button
                  key={o.slug}
                  onClick={() => navigate(`/locations/${o.slug}`)}
                  className="card-light flex items-center justify-between p-4 text-left transition hover:border-crimson"
                >
                  <span className="font-display text-sm font-bold text-ink">{o.title}</span>
                  <span className="font-mono text-xs text-crimson">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
