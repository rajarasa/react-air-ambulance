import { useEffect, useRef, useState, type TouchEvent } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  PhoneCall,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react'
import {
  PATIENT_TESTIMONIALS,
  PHONE_DISPLAY,
  PHONE_TEL,
  TRANSFER_GALLERY,
  WHATSAPP,
} from '../data/content'
import { DepthReveal, Img, SectionHead, TelemetryPulse, TiltCard } from './ui'

export default function TestimonialsAndReviews() {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)
  const [autoplay, setAutoplay] = useState(true)
  const [hovered, setHovered] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth
      if (w >= 1024) setPerView(3)
      else if (w >= 768) setPerView(2)
      else setPerView(1)
    }
    updatePerView()
    window.addEventListener('resize', updatePerView, { passive: true })
    return () => window.removeEventListener('resize', updatePerView)
  }, [])

  const maxIndex = Math.max(0, PATIENT_TESTIMONIALS.length - perView)

  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  useEffect(() => {
    if (!autoplay || hovered || maxIndex === 0) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5200)
    return () => window.clearInterval(timer)
  }, [autoplay, hovered, maxIndex])

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1))
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1))

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    if (Math.abs(delta) > 42) {
      if (delta < 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  const shiftPercent = (index * 100) / perView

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

        {/* Interactive Patient & Clinician Testimonials Swiper */}
        <div
          className="mt-20 border-t border-ink/10 pt-16"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              eyebrow="Patient & Physician Voices · Sample Testimonials"
              title="Family Stories & Outcomes"
              text="Representative patient family and referring clinician testimonials across international repatriation and domestic flying ICU corridors."
            />

            {/* Swiper Navigation Controls */}
            <div className="mb-12 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoplay((a) => !a)}
                aria-label={autoplay ? 'Pause testimonial slider' : 'Play testimonial slider'}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink transition hover:border-crimson hover:text-crimson"
              >
                {autoplay ? <Pause size={12} /> : <Play size={12} />}
                {autoplay ? 'Auto' : 'Paused'}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:border-crimson hover:bg-crimson hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:border-crimson hover:bg-crimson hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient and family testimonials"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translate3d(-${shiftPercent}%, 0, 0)` }}
            >
              {PATIENT_TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="shrink-0 px-2.5"
                  style={{ width: `${100 / perView}%` }}
                >
                  <article className="card-light flex h-full flex-col justify-between p-6 shadow-sm sm:p-7">
                    <div>
                      {/* Google Review Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">
                            {t.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-display text-sm font-bold text-ink">{t.name}</div>
                            <div className="text-[11px] text-warmgrey">{t.role}</div>
                          </div>
                        </div>
                        {/* Google 'G' Badge */}
                        <span
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white shadow-xs"
                          title="Google Review Style"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                            />
                          </svg>
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-[#FBBC05]" aria-label="5 out of 5 stars">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star key={s} size={14} fill="currentColor" />
                          ))}
                        </div>
                        <span className="rounded-full border border-ink/10 bg-stone px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                          {t.corridor}
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-ink/90 sm:text-[14.5px]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-ink/10 pt-3.5">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson">
                        {t.service}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-ink/75">
                        <ShieldCheck size={12} className="text-crimson" /> {t.outcome}
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Pagination + Swipe Hint */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 px-2">
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show testimonial slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === idx ? 'w-7 bg-crimson' : 'w-2 bg-ink/20 hover:bg-ink/40'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warmgrey">
              Showing {index + 1}–{Math.min(PATIENT_TESTIMONIALS.length, index + perView)} of{' '}
              {PATIENT_TESTIMONIALS.length} · Swipe or use arrows
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
