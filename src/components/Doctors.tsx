import { useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { DOCTORS, LEGAL } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import ProfileModal, { type ProfileModalPerson } from './ProfileModal'
import { DepthReveal, Img, SectionHead, TelemetryPulse, TiltCard } from './ui'

export default function Doctors({
  hidePageLink = false,
  specialtyFilter = 'All Specialists',
}: {
  hidePageLink?: boolean
  specialtyFilter?: string
}) {
  const [selected, setSelected] = useState<ProfileModalPerson | null>(null)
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
                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-warmgrey">{d.summary}</p>
                </div>
                <div className="mt-5 border-t border-ink/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {d.certs.slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-emerald-800"
                      >
                        {c}
                      </span>
                    ))}
                    {d.tags.slice(0, Math.max(2, 5 - Math.min(3, d.certs.length))).map((t) => (
                      <span key={t} className="tag-light">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition group-hover:text-crimson">
                    View Full Profile <ArrowUpRight size={13} />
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
              data-cursor="PROFILE"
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
              <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-warmgrey sm:text-base">
                {LEGAL.summary}
              </p>
              <div className="mt-5 border-t border-ink/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {LEGAL.certs.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-emerald-800"
                    >
                      {c}
                    </span>
                  ))}
                  {LEGAL.tags.slice(0, 4).map((t) => (
                    <span key={t} className="tag-light">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition group-hover:text-crimson">
                  View Full Profile <ArrowUpRight size={13} />
                </span>
              </div>
            </article>
          </DepthReveal>
        </div>
      </div>

      <ProfileModal
        person={selected}
        onClose={() => setSelected(null)}
        onConsult={() => {
          setSelected(null)
          navigate('/contact')
        }}
      />
    </section>
  )
}
