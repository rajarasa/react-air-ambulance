import { useState } from 'react'
import PageBanner from './PageBanner'
import Doctors from '../components/Doctors'
import { LEADERS, LEADERS_QUOTE } from '../data/content'
import { DepthReveal, Img, SectionHead } from '../components/ui'
import Contact from '../components/Contact'

const SPECIALTY_FILTERS = ['All Specialists', 'Emergency Medicine', 'Pediatric & ECMO']

export default function DoctorsPage() {
  const [filter, setFilter] = useState('All Specialists')

  return (
    <>
      <PageBanner
        eyebrow="Medical Command & Aviation Advisory"
        title="Medical Director, Flight Physicians & Legal Counsel"
        subtitle="Every REACT mission is led by a qualified Emergency Physician trained in critical care aviation, guided by our Medical Director and aviation legal counsel."
        routeLabel="MEDICAL TEAM"
      />

      <section className="relative z-10 border-b border-ink/10 bg-alabaster py-20 text-ink">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <SectionHead eyebrow="Clinical Leadership" title="Founder & Medical Director" />
          <div className="max-w-3xl">
            {LEADERS.map((l, i) => (
              <DepthReveal key={l.name} delay={i * 0.08}>
                <article className="card-light flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-start gap-5">
                      <Img
                        name={l.photo}
                        alt={l.name}
                        className="h-28 w-28 shrink-0 rounded-2xl border border-ink/10 object-cover object-top"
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
                    <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                      {l.bio.split('\n\n').map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    {l.quote && (
                      <blockquote className="mt-5 border-l-2 border-crimson bg-stone/70 p-4 text-sm italic leading-relaxed text-ink">
                        &ldquo;{l.quote}&rdquo;
                      </blockquote>
                    )}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
                    {l.tags.map((t) => (
                      <span key={t} className="tag-light">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </DepthReveal>
            ))}
          </div>

          <div className="mt-10 rounded-r-2xl border-l-4 border-crimson bg-white p-6 shadow-sm sm:p-8">
            <blockquote className="font-display text-xl font-bold text-ink sm:text-2xl">
              {LEADERS_QUOTE}
            </blockquote>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-2">
            {SPECIALTY_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                  filter === f
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/15 bg-white text-warmgrey hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-2 font-mono text-xs text-warmgrey">
              Click any doctor card below to open their full clinical dossier.
            </span>
          </div>
        </div>
      </section>

      <Doctors hidePageLink specialtyFilter={filter} />
      <Contact />
    </>
  )
}
