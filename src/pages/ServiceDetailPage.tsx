import { useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, PhoneCall } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL, SERVICES, findServiceBySlug } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { Img } from '../components/ui'
import PageBanner from './PageBanner'
import Contact from '../components/Contact'

export default function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const { navigate } = useRouter()
  const service = findServiceBySlug(slug)
  const related = SERVICES.filter((s) => s.slug !== service.slug && s.group === service.group).slice(0, 3)

  return (
    <>
      <PageBanner
        eyebrow={`${service.group} · Module ${service.n}`}
        title={service.title}
        subtitle={service.text}
        routeLabel={service.title.toUpperCase()}
      />

      <section className="relative z-10 bg-stone py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="card-light overflow-hidden p-3">
                <Img name={service.image} alt={service.title} className="aspect-[16/10] w-full rounded-xl" />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
                  <PhoneCall size={14} /> Dispatch Now · {PHONE_DISPLAY}
                </a>
                <button onClick={() => navigate('/services')} className="btn-outline-light">
                  <ArrowLeft size={14} /> All 14 Services
                </button>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="card-light p-6 sm:p-8">
                <span className="eyebrow">Clinical Briefing</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">Aeromedical Capabilities</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-warmgrey sm:text-base">
                  {service.extended.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <h3 className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-ink">
                  Core Operational Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {service.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={15} className="mt-0.5 shrink-0 text-crimson" /> {b}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-ink">
                  Primary Clinical Indications
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {service.indications.map((ind) => (
                    <li key={ind} className="flex items-start gap-2 text-sm text-warmgrey">
                      <Check size={14} className="mt-0.5 shrink-0 text-crimson" /> {ind}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-20 border-t border-ink/10 pt-14">
              <h3 className="font-display text-2xl font-bold text-ink">Related {service.group} Services</h3>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {related.map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => navigate(`/services/${r.slug}`)}
                    className="card-light flex flex-col justify-between p-6 text-left transition hover:border-crimson"
                  >
                    <div>
                      <span className="eyebrow">{r.n} · {r.group}</span>
                      <h4 className="mt-2 font-display text-lg font-bold text-ink">{r.title}</h4>
                      <p className="mt-2 line-clamp-2 text-xs text-warmgrey">{r.text}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-crimson">
                      View Service <ArrowRight size={13} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Contact />
    </>
  )
}
