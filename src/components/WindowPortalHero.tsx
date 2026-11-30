import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, PhoneCall } from 'lucide-react'
import { HERO, PHONE_DISPLAY, PHONE_TEL, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'

gsap.registerPlugin(ScrollTrigger)

export default function WindowPortalHero() {
  const containerRef = useRef<HTMLElement>(null)
  const skyRef = useRef<HTMLImageElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const windowFrameRef = useRef<HTMLDivElement>(null)
  const flLabelRef = useRef<HTMLSpanElement>(null)
  const leftTextRef = useRef<HTMLDivElement>(null)
  const rightTextRef = useRef<HTMLDivElement>(null)
  const emergedRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const { navigate } = useRouter()

  useLayoutEffect(() => {
    const container = containerRef.current
    const sky = skyRef.current
    const scrim = scrimRef.current
    const win = windowFrameRef.current
    const flLabel = flLabelRef.current
    const left = leftTextRef.current
    const right = rightTextRef.current
    const emerged = emergedRef.current
    const hint = scrollHintRef.current
    if (!container || !sky || !win || !left || !right || !emerged) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const setup = (endDist: string) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: endDist,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        tl.to(left, { x: -130, opacity: 0, ease: 'power2.in', duration: 0.28 }, 0)
        tl.to(right, { x: 130, opacity: 0, ease: 'power2.in', duration: 0.28 }, 0)
        if (hint) tl.to(hint, { opacity: 0, duration: 0.14 }, 0)
        if (flLabel) tl.to(flLabel, { opacity: 0, duration: 0.12 }, 0)

        tl.fromTo(win, { scale: 1 }, { scale: 18, ease: 'power2.inOut', duration: 0.68 }, 0.03)
        tl.fromTo(sky, { scale: 1.0 }, { scale: 1.28, ease: 'none', duration: 1 }, 0)
        if (scrim) tl.fromTo(scrim, { opacity: 0 }, { opacity: 1, ease: 'power2.out', duration: 0.32 }, 0.4)

        tl.fromTo(
          emerged,
          { opacity: 0, scale: 0.9, y: 18 },
          { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.36 },
          0.5
        )
      }

      mm.add('(min-width: 768px)', () => setup('+=165%'))
      mm.add('(max-width: 767px)', () => setup('+=90%'))
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="top">
      <section
        ref={containerRef}
        className="relative h-dvh w-full overflow-hidden bg-[#EAE6DF] text-ink"
      >
        <img
          ref={skyRef}
          src={img('sky-clouds.jpg')}
          alt="High-altitude sunlit clouds view from REACT Air Ambulance"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/40" />
        {/* Dark Readability Scrim Revealed Only During Zoom-Through Sky Phase */}
        <div
          ref={scrimRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/45 to-obsidian/70 opacity-0"
        />
        <div className="film-grain pointer-events-none absolute inset-0" />

        {/* Oval Aircraft Window — Balanced Proportion on Mobile & Desktop */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
          <div
            ref={windowFrameRef}
            className="relative h-[34dvh] max-h-[460px] w-[56vw] max-w-[340px] rounded-[9999px] will-change-transform sm:h-[44dvh] md:h-[54dvh] md:w-[350px]"
            style={{
              boxShadow:
                '0 0 0 150vmax #EAE6DF, inset 0 22px 44px rgba(17,17,19,0.32), inset 0 -10px 24px rgba(255,255,255,0.45)',
            }}
          >
            <div className="absolute -inset-2.5 rounded-[9999px] border-[10px] border-[#F6F3EE] shadow-[0_10px_34px_rgba(17,17,19,0.18)] sm:-inset-3 sm:border-[12px]" />
            <div className="absolute -inset-0.5 rounded-[9999px] border border-[#C9C1B5]" />
            <div
              className="absolute inset-0 rounded-[9999px]"
              style={{
                background:
                  'linear-gradient(128deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.06) 36%, transparent 56%)',
              }}
            />
            <div className="absolute left-1/2 top-3 h-1.5 w-12 -translate-x-1/2 rounded-full bg-[#D8D1C6]/80" />
            <div className="absolute bottom-3.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink/35" />
            <div className="flex h-full items-center justify-center">
              <span
                ref={flLabelRef}
                className="font-mono text-[9.5px] font-medium uppercase tracking-[0.34em] text-white/90 drop-shadow"
              >
                REACT · FL410
              </span>
            </div>
          </div>
        </div>

        {/* Split Editorial Headlines: Clean Paired Stack on Mobile, Side-Flanks on Desktop */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pb-32 pt-20 md:flex-row md:items-center md:px-10 md:py-0">
          <div ref={leftTextRef} className="max-w-xs will-change-transform lg:max-w-md">
            <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-warmgrey md:mb-2 md:text-[10px]">
              <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" />
              <span>{HERO.badge}</span>
            </div>
            <h1
              className="font-display font-light leading-[0.98] tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              When Every
              <span className="block font-bold">Second</span>
            </h1>
            <p className="mt-3 hidden max-w-[250px] text-xs leading-relaxed text-warmgrey lg:block sm:text-sm">
              Doctor-led flying ICU evacuations across India &amp; worldwide.
            </p>
          </div>

          <div
            ref={rightTextRef}
            className="mb-4 self-end text-right will-change-transform md:mb-0 md:max-w-xs md:self-center lg:max-w-md"
          >
            <p className="mb-2 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-warmgrey md:block">
              HYD · DEL · BOM · GLOBAL
            </p>
            <p
              className="font-display font-light leading-[0.98] tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              Counts,
              <span className="block font-bold text-crimson">We REACT</span>
            </p>
            <p className="ml-auto mt-3 hidden max-w-[250px] text-xs leading-relaxed text-warmgrey lg:block sm:text-sm">
              18-minute average command dispatch · Bed-to-bed critical care.
            </p>
          </div>
        </div>

        {/* Mid-Sky Emerged Statement — High-Contrast Obsidian Tiles */}
        <div
          ref={emergedRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1320px] flex-col justify-center px-5 pb-20 opacity-0 will-change-transform sm:px-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.26em] text-white/95 drop-shadow">
              RAPID EMERGENCY AEROCARE TEAM
            </p>
            <h2
              className="mt-2 font-display font-light leading-[1.05] tracking-[-0.03em] text-white drop-shadow-md"
              style={{ fontSize: 'clamp(1.8rem, 4.3vw, 3.65rem)' }}
            >
              Hospital-grade <span className="font-bold">critical care</span> at 41,000 feet.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow sm:text-base">
              {HERO.sub}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {HERO.stats.map((s) => (
              <div
                key={s.v}
                className="rounded-2xl border border-white/25 bg-obsidian/75 p-3.5 text-white shadow-lg backdrop-blur-md sm:p-5"
              >
                <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-silver">{s.v}</div>
                <div className="mt-1 font-display text-xl font-bold tracking-tight sm:text-3xl">{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex flex-col items-center gap-2 px-4 sm:bottom-6">
          <div
            ref={scrollHintRef}
            className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-warmgrey"
          >
            <ArrowDown size={11} className="animate-bounce text-crimson" /> Scroll to fly through window
          </div>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/95 p-1.5 shadow-[0_12px_36px_rgba(17,17,19,0.16)] backdrop-blur-md">
            <button onClick={() => navigate('/contact')} className="btn-ink !px-4 !py-2 !text-[10.5px] sm:!px-5 sm:!py-2.5">
              Get a Free Quote <ArrowRight size={13} />
            </button>
            <a href={PHONE_TEL} className="btn-crimson pulse-crimson !px-4 !py-2 !text-[10.5px] sm:!px-5 sm:!py-2.5">
              <PhoneCall size={13} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
