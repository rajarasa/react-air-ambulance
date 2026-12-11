import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { ABOUT, HOSPITALS, LEADERS, LEADERS_QUOTE } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import ProfileModal, { type ProfileModalPerson } from './ProfileModal'
import { DepthReveal, Img, SectionHead } from './ui'

export default function About({ hidePageLink = false }: { hidePageLink?: boolean }) {
  const { navigate } = useRouter()
  const [selectedLeader, setSelectedLeader] = useState<ProfileModalPerson | null>(null)

  return (
    <section id="about" className="relative z-10 border-t border-ink/10 bg-white py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <DepthReveal className="lg:col-span-6">
            <p className="eyebrow mb-3">{ABOUT.eyebrow}</p>
            <h2 className="h2 text-ink">{ABOUT.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">{ABOUT.p1}</p>
            <p className="mt-3 text-base leading-relaxed text-warmgrey">{ABOUT.p2}</p>
            <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6">
              {ABOUT.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm font-medium text-ink sm:text-base">
                  <Check size={17} className="mt-0.5 shrink-0 text-crimson" /> {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
              {ABOUT.stats.map((s, idx) => (
                <div key={s.v} className={`p-4 sm:p-5 ${idx < 2 ? 'border-r border-ink/10' : ''}`}>
                  <div className="font-display text-xl font-bold text-ink sm:text-2xl">{s.k}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-warmgrey">{s.v}</div>
                </div>
              ))}
            </div>
            {!hidePageLink && (
              <div className="mt-8">
                <button onClick={() => navigate('/about')} className="btn-outline-light">
                  Full About &amp; Accreditation <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </DepthReveal>

          <DepthReveal delay={0.1} className="lg:col-span-6">
            <div className="card-light overflow-hidden p-3">
              <Img
                name={ABOUT.image}
                alt="REACT air ambulance operations"
                className="aspect-[4/3] w-full rounded-xl"
                fallback="REACT"
              />
              <div className="flex items-center justify-between px-2 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-warmgrey">
                <span>PHYSICIAN-LED AEROMEDICAL COMMAND</span>
                <span className="font-bold text-crimson">24 / 7 / 365</span>
              </div>
            </div>
          </DepthReveal>
        </div>

        {/* Leadership */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow="Medical Direction" title="Clinical Leadership" />
            {!hidePageLink && (
              <button onClick={() => navigate('/doctors')} className="btn-outline-light mb-12">
                Meet Full Medical Team <ArrowUpRight size={15} />
              </button>
            )}
          </div>
          <div className="max-w-3xl">
            {LEADERS.map((l, i) => (
              <DepthReveal key={l.name} delay={i * 0.08}>
                <article
                  onClick={() =>
                    setSelectedLeader({
                      initials: l.initials,
                      photo: l.photo,
                      name: l.name,
                      title: l.title,
                      badge: l.role,
                      quote: l.quote,
                      bio: l.bio,
                      certs: l.certs,
                      tags: l.tags,
                    })
                  }
                  data-cursor="PROFILE"
                  className="card-light group flex h-full cursor-pointer flex-col justify-between p-6 transition hover:border-crimson/50 sm:p-8"
                >
                  <div>
                    <div className="flex items-start gap-5">
                      <Img
                        name={l.photo}
                        alt={l.name}
                        className="h-24 w-24 shrink-0 rounded-xl border border-ink/10 object-cover object-top"
                        fallback={l.initials}
                      />
                      <div>
                        <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                          {l.role}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold text-ink">{l.name}</h3>
                        <p className="mt-0.5 font-mono text-xs font-medium text-warmgrey">{l.title}</p>
                      </div>
                    </div>
                    <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-warmgrey sm:text-base">
                      {l.summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-ink/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {l.certs.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-emerald-800"
                        >
                          {c}
                        </span>
                      ))}
                      {l.tags.map((t) => (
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
            ))}
          </div>

          <DepthReveal className="mt-10 rounded-r-2xl border-l-4 border-crimson bg-white p-6 shadow-sm sm:p-8">
            <blockquote className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
              {LEADERS_QUOTE}
            </blockquote>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-warmgrey">
              Built on clinical leadership, compassionate care, and accountable coordination.
            </p>
          </DepthReveal>
        </div>

        {/* Referral Hospitals Full-Color Marquee */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <SectionHead
            eyebrow="Trusted Network"
            title="Our Referral Hospitals"
            text="We coordinate directly with India's leading hospitals for seamless patient handover."
          />

          <div className="overflow-hidden border-y border-ink/10 bg-[#FAF9F6] py-6">
            <div className="marquee flex items-center gap-6 px-6">
              {[...HOSPITALS, ...HOSPITALS].map((h, idx) => (
                <div
                  key={`${h.name}-${idx}`}
                  className="group flex shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 py-3.5 shadow-sm transition hover:border-crimson/40 hover:shadow-md"
                >
                  {h.logo ? (
                    <Img
                      name={h.logo}
                      alt={h.name}
                      className="h-11 w-auto !object-contain opacity-100 saturate-[1.22] contrast-[1.04] transition duration-200 group-hover:scale-105"
                      fallback={h.name}
                    />
                  ) : (
                    <span className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-widest text-[#0C4A6E]">
                      <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                      {h.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProfileModal
        person={selectedLeader}
        onClose={() => setSelectedLeader(null)}
        onConsult={() => {
          setSelectedLeader(null)
          navigate('/contact')
        }}
      />
    </section>
  )
}
