import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, MapPin, X } from 'lucide-react'
import { DOCTORS, LEGAL, PHONE_DISPLAY, PHONE_TEL } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { DepthReveal, Img, SectionHead, TelemetryPulse, TiltCard } from './ui'

type SelectedPerson = {
  initials: string
  photo: string
  name: string
  title: string
  badge: string
  location?: string
  bio: string
  certs: string[]
  tags: string[]
}

export default function Doctors({
  hidePageLink = false,
  specialtyFilter = 'All Specialists',
}: {
  hidePageLink?: boolean
  specialtyFilter?: string
}) {
  const [selected, setSelected] = useState<SelectedPerson | null>(null)
  const { navigate } = useRouter()

  const filteredDoctors = DOCTORS.filter((d) => {
    if (specialtyFilter === 'Pediatric & ECMO') {
      return /pediatric|ecmo/i.test(d.title) || d.tags.some((t) => /pediatric|ecmo/i.test(t))
    }
    if (specialtyFilter === 'Emergency Medicine') {
      return !/pediatric|ecmo/i.test(d.title)
    }
    return true
  })

  return (
    <section id="doctors" className="relative z-10 bg-stone py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Doctor-Led Every Mission"
            title="Meet Our Medical Team"
            text="Every REACT mission is led by a qualified Emergency Physician trained in critical care transport. Our doctors are not passengers — they are the clinical command on every flight."
          />
          {!hidePageLink && (
            <button onClick={() => navigate('/doctors')} className="btn-outline-light mb-12">
              Open Full Doctors Directory <ArrowUpRight size={15} />
            </button>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((d, i) => (
            <DepthReveal key={d.name} delay={(i % 3) * 0.06}>
              <TiltCard
                onClick={() =>
                  setSelected({
                    initials: d.initials,
                    photo: d.photo,
                    name: d.name,
                    title: d.title,
                    badge: d.exp,
                    location: d.location,
                    bio: d.bio,
                    certs: d.certs,
                    tags: d.tags,
                  })
                }
                dataCursor="PROFILE"
                className="card-light group flex h-full cursor-pointer flex-col justify-between p-6 transition-colors hover:border-crimson/50"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <Img
                      name={d.photo}
                      alt={d.name}
                      className="h-20 w-20 shrink-0 rounded-xl border border-ink/10 object-cover object-top"
                      fallback={d.initials}
                    />
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-crimson">
                        <TelemetryPulse /> {d.exp}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight text-ink">
                        {d.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-warmgrey">{d.title}</p>
                      {d.location && (
                        <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-ink/75">
                          <MapPin size={10} className="text-crimson" /> {d.location}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/85">
                    {d.bio.split('\n\n').map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
                <div className="mt-5 border-t border-ink/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {d.certs.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-emerald-800"
                      >
                        {c}
                      </span>
                    ))}
                    {d.tags.map((t) => (
                      <span key={t} className="tag-light">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition group-hover:text-crimson">
                    Open Clinical Dossier <ArrowUpRight size={13} />
                  </span>
                </div>
              </TiltCard>
            </DepthReveal>
          ))}
        </div>

        {/* Aviation Legal Counsel */}
        <div className="mt-24 border-t border-ink/10 pt-16">
          <SectionHead eyebrow="Aviation Legal Advisory" title="Our Legal Counsel" />
          <DepthReveal className="max-w-3xl">
            <article
              onClick={() =>
                setSelected({
                  initials: LEGAL.initials,
                  photo: LEGAL.photo,
                  name: LEGAL.name,
                  title: LEGAL.title,
                  badge: 'Legal Counsel',
                  bio: LEGAL.bio,
                  certs: LEGAL.certs,
                  tags: LEGAL.tags,
                })
              }
              className="card-light group cursor-pointer p-6 transition hover:border-crimson/50 sm:p-8"
            >
              <div className="flex items-start gap-5">
                <Img
                  name={LEGAL.photo}
                  alt={LEGAL.name}
                  className="h-24 w-24 shrink-0 rounded-xl border border-ink/10 object-cover object-top"
                  fallback={LEGAL.initials}
                />
                <div>
                  <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                    Legal Counsel
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">{LEGAL.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-warmgrey">{LEGAL.title}</p>
                </div>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-warmgrey sm:text-base">
                {LEGAL.bio.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
                {LEGAL.certs.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-emerald-800"
                  >
                    {c}
                  </span>
                ))}
                {LEGAL.tags.map((t) => (
                  <span key={t} className="tag-light">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </DepthReveal>
        </div>
      </div>

      {/* Clinical Profile Modal Rendered via Portal Above Global Header */}
      {selected &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-ink/15 bg-white text-ink shadow-2xl md:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close profile"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:bg-ink hover:text-white"
              >
                <X size={16} />
              </button>
              <div className="bg-stone md:col-span-5">
                <Img
                  name={selected.photo}
                  alt={selected.name}
                  className="h-72 w-full object-cover object-top md:h-full md:min-h-[420px]"
                  fallback={selected.initials}
                />
              </div>
              <div className="flex max-h-[90vh] flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 pr-8">
                    <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                      {selected.badge}
                    </span>
                    {selected.location && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-stone px-3 py-0.5 font-mono text-[10px] font-semibold text-ink">
                        <MapPin size={10} className="text-crimson" /> {selected.location}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink">{selected.name}</h3>
                  <p className="mt-1 font-mono text-xs font-medium text-warmgrey">{selected.title}</p>
                  <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink/90 sm:text-base">
                    {selected.bio.split('\n\n').map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {selected.certs.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-800"
                      >
                        {c}
                      </span>
                    ))}
                    {selected.tags.map((t) => (
                      <span key={t} className="tag-light">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-ink/10 pt-5">
                  <a href={PHONE_TEL} className="btn-crimson">
                    24/7 Dispatch · {PHONE_DISPLAY}
                  </a>
                  <button
                    onClick={() => {
                      setSelected(null)
                      navigate('/contact')
                    }}
                    className="btn-outline-light"
                  >
                    Request Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
