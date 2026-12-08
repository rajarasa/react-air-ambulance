import { ArrowUpRight, MessageCircle, PhoneCall, Quote, Star } from 'lucide-react'
import {
  GOOGLE_REVIEWS,
  PATIENT_TESTIMONIALS,
  PHONE_DISPLAY,
  PHONE_TEL,
  TRANSFER_GALLERY,
  WHATSAPP,
} from '../data/content'
import { DepthReveal, Img, SectionHead, TelemetryPulse, TiltCard } from './ui'

export default function TestimonialsAndReviews() {
  return (
    <section id="reviews" className="relative z-10 border-t border-ink/10 bg-alabaster py-24 text-ink lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Patient Transfer Gallery */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Patient Outcomes & Transfer Gallery"
            title="Trusted Across Global Corridors"
            text="Bed-to-bed international medical repatriations and domestic ICU transfers led directly by REACT physicians."
          />
          <div className="mb-12 flex flex-wrap gap-2.5">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-attention inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-emerald-700"
            >
              <MessageCircle size={14} /> WhatsApp Coordinator
            </a>
            <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
              <PhoneCall size={14} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRANSFER_GALLERY.map((item, i) => (
            <DepthReveal key={item.title} delay={i * 0.05}>
              <TiltCard className="card-light group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Img
                    name={item.image}
                    alt={item.title}
                    className="h-full w-full transition duration-500 group-hover:scale-105"
                    fallback={item.title}
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink shadow-sm">
                    <TelemetryPulse /> {item.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-warmgrey sm:text-sm">{item.caption}</p>
                </div>
              </TiltCard>
            </DepthReveal>
          ))}
        </div>

        {/* Patient & Family Testimonials */}
        <div className="mt-20 border-t border-ink/10 pt-16">
          <SectionHead
            eyebrow="Patient & Physician Voices"
            title="Family Testimonials"
            text="How families and referring ICU teams describe travelling across continents with REACT physicians."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {PATIENT_TESTIMONIALS.map((t, i) => (
              <DepthReveal key={t.name} delay={i * 0.06}>
                <article className="card-light flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                        <Quote size={16} />
                      </span>
                      <span className="rounded-full border border-ink/10 bg-stone px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                        {t.corridor}
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-ink/90 sm:text-base">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-ink/10 pt-4">
                    <div className="font-display text-base font-bold text-ink">{t.name}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-crimson">
                      {t.service}
                    </div>
                  </div>
                </article>
              </DepthReveal>
            ))}
          </div>
        </div>

        {/* Google Reviews Showcase */}
        <div className="mt-20 overflow-hidden rounded-3xl border border-ink/10 bg-obsidian p-6 text-white shadow-xl sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="eyebrow mb-2">Verified Patient Feedback Showcase</p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Google Reviews · 5.0 Rated Care
              </h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-silver">
                Initial sample verified reviews structured for live Google Business Profile widget sync
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-obsidian-elevated px-4 py-3">
              <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={15} fill="currentColor" />
                ))}
              </div>
              <div className="font-mono text-xs font-bold text-white">5.0 / 5.0</div>
              <a
                href="https://www.google.com/search?q=REACT+Air+Ambulance+Hyderabad+reviews"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-silver transition hover:border-white hover:text-white"
              >
                Google Maps <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {GOOGLE_REVIEWS.map((r) => (
              <div
                key={r.reviewer}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-elevated p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={12} fill="currentColor" />
                      ))}
                    </div>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-silver">
                      {r.route}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-sm">{r.text}</p>
                </div>
                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="font-display text-sm font-bold text-white">{r.reviewer}</div>
                  <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-silver/70">
                    {r.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
