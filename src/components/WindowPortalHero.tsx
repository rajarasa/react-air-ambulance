import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, PhoneCall, Plane, RotateCcw } from 'lucide-react'
import { HERO, PHONE_DISPLAY, PHONE_TEL, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { MagneticWrap } from './ui'

gsap.registerPlugin(ScrollTrigger)

const HERO_BACKUP_KEY = 'react_hero_v1_backup'
const HERO_MODE_KEY = 'react_hero_mode'

const HERO_V1_SNAPSHOT = {
  version: 'v1',
  badge: HERO.badge,
  leftTitle: 'When Every Second',
  rightTitle: 'Counts, We REACT',
  emergedTitle: 'Hospital-grade critical care at 41,000 feet.',
  hint: 'Scroll to fly through window',
}

type HeroMode = 'v2' | 'v1'

export default function WindowPortalHero() {
  const containerRef = useRef<HTMLElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)
  const skyRef = useRef<HTMLImageElement>(null)
  const cloudMidRef = useRef<HTMLDivElement>(null)
  const cloudForeRef = useRef<HTMLDivElement>(null)
  const aircraftLayerRef = useRef<HTMLDivElement>(null)
  const aircraftImgRef = useRef<HTMLImageElement>(null)
  const jetWindowMaskRef = useRef<SVGEllipseElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const cabinWallRef = useRef<HTMLDivElement>(null)
  const cutoutEllipseRef = useRef<SVGEllipseElement>(null)
  const windowFrameRef = useRef<HTMLDivElement>(null)
  const flLabelRef = useRef<HTMLSpanElement>(null)
  const leftTextRef = useRef<HTMLDivElement>(null)
  const rightTextRef = useRef<HTMLDivElement>(null)
  const emergedRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)
  const { navigate } = useRouter()

  const [heroMode, setHeroMode] = useState<HeroMode>(() => {
    try {
      const saved = localStorage.getItem(HERO_MODE_KEY)
      return saved === 'v1' ? 'v1' : 'v2'
    } catch {
      return 'v2'
    }
  })

  // Automatically store immutable v1 hero snapshot in localStorage on mount
  useEffect(() => {
    try {
      if (!localStorage.getItem(HERO_BACKUP_KEY)) {
        localStorage.setItem(
          HERO_BACKUP_KEY,
          JSON.stringify({ ...HERO_V1_SNAPSHOT, savedAt: new Date().toISOString() })
        )
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [])

  const toggleHeroVersion = () => {
    const next: HeroMode = heroMode === 'v2' ? 'v1' : 'v2'
    scrollProgressRef.current = 0
    try {
      localStorage.setItem(HERO_MODE_KEY, next)
    } catch {
      // Ignore storage errors
    }
    setHeroMode(next)
  }

  // Subtle 3D mouse parallax on desktop pointer-fine devices
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = parallaxRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    const rx = (-ny * 1.6).toFixed(2)
    const ry = (nx * 2.0).toFixed(2)
    const tx = (-nx * 10).toFixed(1)
    const ty = (-ny * 8).toFixed(1)
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`
  }

  const handleMouseLeave = () => {
    if (parallaxRef.current) {
      parallaxRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
    }
  }

  useLayoutEffect(() => {
    const container = containerRef.current
    const sky = skyRef.current
    const cloudMid = cloudMidRef.current
    const cloudFore = cloudForeRef.current
    const aircraftLayer = aircraftLayerRef.current
    const aircraftImg = aircraftImgRef.current
    const jetHole = jetWindowMaskRef.current
    const scrim = scrimRef.current
    const wall = cabinWallRef.current
    const ellipse = cutoutEllipseRef.current
    const win = windowFrameRef.current
    const flLabel = flLabelRef.current
    const left = leftTextRef.current
    const right = rightTextRef.current
    const emerged = emergedRef.current
    const hint = scrollHintRef.current
    if (!container || !sky || !wall || !ellipse || !win || !left || !right || !emerged) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const syncApertureScale = (s: number, layerOpacity = 1) => {
      const rx = win.offsetWidth * 0.5 * s
      const ry = win.offsetHeight * 0.5 * s
      ellipse.setAttribute('rx', `${rx.toFixed(1)}`)
      ellipse.setAttribute('ry', `${ry.toFixed(1)}`)
      gsap.set(win, { scale: s, opacity: layerOpacity, clearProps: 'filter' })
      gsap.set(wall, { opacity: layerOpacity, clearProps: 'filter' })
    }

    const resetInitialVisuals = () => {
      scrollProgressRef.current = 0
      gsap.set(left, { x: 0, opacity: 1, clearProps: 'filter' })
      gsap.set(right, { x: 0, opacity: 1, clearProps: 'filter' })
      if (hint) gsap.set(hint, { opacity: 1, clearProps: 'filter' })
      gsap.set(sky, { scale: 1.06, clearProps: 'filter' })
      if (cloudMid) gsap.set(cloudMid, { opacity: 0.55 })
      if (cloudFore) gsap.set(cloudFore, { opacity: 0.4 })
      if (scrim) gsap.set(scrim, { opacity: 0 })
      gsap.set(emerged, { opacity: 0, scale: 0.94, y: 16 })

      // Keep cabinWall & oval window SOLID (opacity: 1) behind aircraftLayer at start so
      // cross-dissolve NEVER leaks clouds through semi-transparent wall (eliminates double exposure)
      syncApertureScale(1, 1)
      if (jetHole) {
        jetHole.setAttribute('rx', '0')
        jetHole.setAttribute('ry', '0')
      }
      if (heroMode === 'v2') {
        if (aircraftLayer) gsap.set(aircraftLayer, { opacity: 1, clearProps: 'filter' })
        if (aircraftImg) gsap.set(aircraftImg, { scale: 1, clearProps: 'filter' })
        if (flLabel) gsap.set(flLabel, { opacity: 1 })
      } else {
        if (aircraftLayer) gsap.set(aircraftLayer, { opacity: 0 })
        if (flLabel) gsap.set(flLabel, { opacity: 1, clearProps: 'filter' })
      }
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      const setup = (endDist: string) => {
        resetInitialVisuals()

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: endDist,
            scrub: 0.12,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              scrollProgressRef.current = self.progress
              if (self.progress <= 0.008 && self.direction < 0) {
                resetInitialVisuals()
              }
            },
            onLeaveBack: resetInitialVisuals,
            onEnterBack: () => {
              gsap.set([left, right, win, wall], { clearProps: 'filter' })
              if (aircraftImg) gsap.set(aircraftImg, { clearProps: 'filter' })
            },
            onRefresh: (self) => {
              if (self.progress <= 0.008) resetInitialVisuals()
            },
          },
        })

        // Phase 1 (0..0.24): Glide hero headings cleanly out as aircraft zooms in
        tl.to(left, { x: -110, opacity: 0, ease: 'power2.in', duration: 0.2 }, 0)
        tl.to(right, { x: 110, opacity: 0, ease: 'power2.in', duration: 0.2 }, 0)
        if (hint) tl.to(hint, { opacity: 0, duration: 0.12 }, 0)

        if (heroMode === 'v2') {
          const portalState = { p: 0 }

          // Phase 1 (0..0.34): Crisp push anchored straight into fuselage cabin passenger window (49.5% 54.5%)
          if (aircraftImg) {
            tl.fromTo(
              aircraftImg,
              { scale: 1 },
              { scale: 3.1, ease: 'power2.inOut', duration: 0.34 },
              0
            )
          }
          // Expand oval cutout cleanly inside the fuselage window (0.20..0.34),
          // then crisp brief dissolve (0.30..0.35) onto already-opaque #EAE6DF interior wall (zero double-exposure ring!)
          if (aircraftLayer) {
            tl.fromTo(aircraftLayer, { opacity: 1 }, { opacity: 0, ease: 'power1.in', duration: 0.05 }, 0.3)
          }

          // Coordinate exact 3-Phase aperture lock & fly-through:
          tl.to(
            portalState,
            {
              p: 1,
              ease: 'none',
              duration: 1,
              onUpdate: () => {
                const t = portalState.p
                if (jetHole) {
                  if (t < 0.2) {
                    jetHole.setAttribute('rx', '0')
                    jetHole.setAttribute('ry', '0')
                  } else {
                    const holeP = Math.min(1, (t - 0.2) / 0.14)
                    const eased = holeP * (2 - holeP)
                    jetHole.setAttribute('rx', `${(win.offsetWidth * 0.5 * eased).toFixed(1)}`)
                    jetHole.setAttribute('ry', `${(win.offsetHeight * 0.5 * eased).toFixed(1)}`)
                  }
                }
                if (t < 0.34) {
                  syncApertureScale(1, 1)
                } else if (t < 0.68) {
                  const local = (t - 0.34) / 0.34
                  syncApertureScale(1.0 + local * 0.12, 1)
                } else if (t < 0.84) {
                  const local = (t - 0.68) / 0.16
                  const eased = local * local
                  const s = 1.12 + eased * 6.0
                  const fade = Math.max(0, 1 - local * 1.15)
                  syncApertureScale(s, fade)
                } else {
                  syncApertureScale(7.1, 0)
                }
              },
            },
            0
          )

          if (flLabel) {
            tl.to(flLabel, { opacity: 0, duration: 0.08 }, 0.62)
          }
        } else {
          // v1 Reverted Mode: Classic stationary oval sky window fly-through
          const apertureState = { t: 0 }
          if (flLabel) tl.to(flLabel, { opacity: 0, duration: 0.12 }, 0.4)

          tl.to(
            apertureState,
            {
              t: 1,
              ease: 'power2.inOut',
              duration: 0.66,
              onUpdate: () => {
                const p = apertureState.t
                const s = 1 + p * 5.8
                const fade = p > 0.68 ? Math.max(0, 1 - (p - 0.68) / 0.32) : 1
                syncApertureScale(s, fade)
              },
            },
            0.05
          )
        }

        // Scroll-boosted multi-layer cloud acceleration through Phase 2 -> Phase 3
        tl.fromTo(sky, { scale: 1.06 }, { scale: 1.28, ease: 'none', duration: 1 }, 0)
        if (cloudMid) {
          tl.fromTo(cloudMid, { yPercent: 0, opacity: 0.55 }, { yPercent: -6, opacity: 0.75, ease: 'none', duration: 1 }, 0)
        }
        if (cloudFore) {
          tl.fromTo(cloudFore, { yPercent: 2, opacity: 0.4 }, { yPercent: -10, opacity: 0.6, ease: 'none', duration: 1 }, 0)
        }
        if (scrim) tl.fromTo(scrim, { opacity: 0 }, { opacity: 1, ease: 'power2.out', duration: 0.16 }, 0.72)

        tl.fromTo(
          emerged,
          { opacity: 0, scale: 0.95, y: 16 },
          { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.18 },
          0.8
        )
      }

      mm.add('(min-width: 768px)', () => setup('+=185%'))
      mm.add('(max-width: 767px)', () => setup('+=105%'))
    }, containerRef)

    const onResize = () => {
      if (scrollProgressRef.current <= 0.01) resetInitialVisuals()
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [heroMode])

  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(id)
  }, [heroMode])

  const isRealJetStart = heroMode === 'v2'

  return (
    <div id="top">
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-dvh w-full overflow-hidden bg-obsidian text-ink"
      >
        {/* Subtle 3D Mouse-Parallax Atmospheric Stage */}
        <div
          ref={parallaxRef}
          style={{ transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          className="absolute inset-0 will-change-transform"
        >
          {/* Multi-Layer Cloud Deck 1: Continuous High-Altitude Sea of Clouds */}
          <div className="cloud-drift-slow pointer-events-none absolute -inset-4">
            <img
              ref={skyRef}
              src={img('sky-clouds.jpg')}
              alt="High-altitude sunlit clouds view from inside REACT Air Ambulance cabin window"
              decoding="sync"
              className="img-hi-dpi h-full w-full object-cover will-change-transform"
            />
          </div>

          {/* Multi-Layer Cloud Deck 2: Soft Drifting Cumulus Mist Bands */}
          <div
            ref={cloudMidRef}
            className="cloud-drift-fast pointer-events-none absolute -inset-x-24 inset-y-0 opacity-55 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 46% 24% at 32% 44%, rgba(255,252,245,0.42) 0%, transparent 70%), radial-gradient(ellipse 52% 28% at 72% 58%, rgba(255,246,232,0.36) 0%, transparent 72%)',
            }}
          />

          {/* Multi-Layer Cloud Deck 3: Upper Horizon Sun Glint & Stratosphere Haze */}
          <div
            ref={cloudForeRef}
            className="pointer-events-none absolute -inset-12 opacity-40 will-change-transform"
            style={{
              background:
                'radial-gradient(circle at 65% 32%, rgba(255,238,205,0.45) 0%, transparent 55%)',
            }}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/15 via-transparent to-ink/35" />

          {/* Dark Sky Readability Scrim Revealed Smoothly After Window Opens */}
          <div
            ref={scrimRef}
            className="pointer-events-none absolute inset-0 z-[8] bg-gradient-to-b from-obsidian/65 via-obsidian/45 to-obsidian/70 opacity-0"
          />

          {/* Vector SVG Cabin Wall Cutout Mask (Always solid opaque behind v2 aircraft handoff!) */}
          <div ref={cabinWallRef} className="pointer-events-none absolute inset-0 z-10">
            <svg className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <mask id="react-window-aperture-mask">
                  <rect width="100%" height="100%" fill="white" />
                  <ellipse
                    ref={cutoutEllipseRef}
                    cx="50%"
                    cy="50%"
                    rx="14%"
                    ry="27%"
                    fill="black"
                  />
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="#EAE6DF"
                mask="url(#react-window-aperture-mask)"
              />
            </svg>
          </div>

          {/* Crisp Oval Cabin Window Bezel Frame */}
          <div className="pointer-events-none absolute inset-0 z-[12] flex items-center justify-center overflow-hidden">
            <div
              ref={windowFrameRef}
              className="relative h-[34dvh] max-h-[460px] w-[56vw] max-w-[340px] rounded-[9999px] will-change-transform sm:h-[44dvh] md:h-[54dvh] md:w-[350px]"
              style={{
                boxShadow:
                  'inset 0 22px 44px rgba(17,17,19,0.28), inset 0 -10px 24px rgba(255,255,255,0.42)',
              }}
            >
              <div className="absolute -inset-2.5 rounded-[9999px] border-[10px] border-[#F6F3EE] shadow-[0_10px_32px_rgba(17,17,19,0.16)] sm:-inset-3 sm:border-[12px]" />
              <div className="absolute -inset-0.5 rounded-[9999px] border border-[#C9C1B5]" />
              <div
                className="absolute inset-0 rounded-[9999px]"
                style={{
                  background:
                    'linear-gradient(128deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 36%, transparent 58%)',
                }}
              />
              <div className="absolute left-1/2 top-3 h-1.5 w-12 -translate-x-1/2 rounded-full bg-[#D8D1C6]/80" />
              <div className="absolute bottom-3.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink/35" />
              <div className="flex h-full items-center justify-center">
                <span
                  ref={flLabelRef}
                  className="font-mono text-[9.5px] font-medium uppercase tracking-[0.34em] text-white/95 drop-shadow"
                >
                  REACT · FL410
                </span>
              </div>
            </div>
          </div>

          {/* Real HD Aircraft Initial Layer with Clean Iris Cutout (Zero Double-Exposure Washout) */}
          <div
            ref={aircraftLayerRef}
            data-cursor="FLY"
            className={`pointer-events-none absolute inset-0 z-[15] overflow-hidden ${
              isRealJetStart ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              WebkitMaskImage: 'none',
            }}
          >
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <mask id="jet-fuselage-window-mask">
                  <rect width="100%" height="100%" fill="white" />
                  <ellipse ref={jetWindowMaskRef} cx="50%" cy="50%" rx="0" ry="0" fill="black" />
                </mask>
              </defs>
            </svg>
            <div
              className="h-full w-full"
              style={{
                WebkitMask: 'url(#jet-fuselage-window-mask)',
                mask: 'url(#jet-fuselage-window-mask)',
              }}
            >
              <img
                ref={aircraftImgRef}
                src={img('inflight-jet-clouds.jpg')}
                alt="REACT Air Ambulance medical jet flying above clouds"
                decoding="sync"
                fetchPriority="high"
                className="img-hi-dpi h-full w-full object-cover will-change-transform"
                style={{
                  transformOrigin: '49.5% 54.5%',
                  filter: 'contrast(1.04) saturate(1.06)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/15 to-obsidian/70" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian/65" />
            </div>
          </div>
        </div>

        <div className="film-grain pointer-events-none absolute inset-0 z-[16]" />

        {/* Initial Split Editorial Typography */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pb-32 pt-20 md:flex-row md:items-center md:px-10 md:py-0 ${
            isRealJetStart ? 'text-white' : 'text-ink'
          }`}
        >
          <div ref={leftTextRef} className="max-w-xs will-change-transform lg:max-w-md">
            <div
              className={`mb-1.5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] md:mb-2 md:text-[10px] ${
                isRealJetStart ? 'text-white/85 drop-shadow' : 'text-warmgrey'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" />
              <span>{HERO.badge}</span>
            </div>
            <h1
              className={`font-display font-light leading-[0.98] tracking-[-0.03em] ${
                isRealJetStart ? 'text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]' : 'text-ink'
              }`}
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              When Every
              <span className="block font-bold">Second</span>
            </h1>
            <p
              className={`mt-3 hidden max-w-[260px] text-xs leading-relaxed lg:block sm:text-sm ${
                isRealJetStart ? 'text-white/90 drop-shadow' : 'text-warmgrey'
              }`}
            >
              Doctor-led flying ICU evacuations across India &amp; worldwide.
            </p>
          </div>

          <div
            ref={rightTextRef}
            className="mb-4 self-end text-right will-change-transform md:mb-0 md:max-w-xs md:self-center lg:max-w-md"
          >
            <p
              className={`mb-2 hidden font-mono text-[10px] uppercase tracking-[0.22em] md:block ${
                isRealJetStart ? 'text-white/85 drop-shadow' : 'text-warmgrey'
              }`}
            >
              HYD · DEL · BOM · GLOBAL
            </p>
            <p
              className={`font-display font-light leading-[0.98] tracking-[-0.03em] ${
                isRealJetStart ? 'text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]' : 'text-ink'
              }`}
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              Counts,
              <span
                className={`block font-bold ${
                  isRealJetStart ? 'text-[#FF4747] drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]' : 'text-crimson'
                }`}
              >
                We REACT
              </span>
            </p>
            <p
              className={`ml-auto mt-3 hidden max-w-[260px] text-xs leading-relaxed lg:block sm:text-sm ${
                isRealJetStart ? 'text-white/90 drop-shadow' : 'text-warmgrey'
              }`}
            >
              18-minute average command dispatch · Bed-to-bed critical care.
            </p>
          </div>
        </div>

        {/* Mid-Sky Emerged Statement — Revealed After Flying Through the Aircraft Window */}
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
                className="rounded-2xl border border-white/25 bg-obsidian/85 p-3.5 text-white shadow-lg sm:p-5"
              >
                <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-silver">{s.v}</div>
                <div className="mt-1 font-display text-xl font-bold tracking-tight sm:text-3xl">{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Pill — Magnetic Hover Pull + Crisp Solid White */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex flex-col items-center gap-2 px-4 sm:bottom-6">
          <div
            ref={scrollHintRef}
            className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/90 drop-shadow"
            style={!isRealJetStart ? { color: '#6D6962', textShadow: 'none' } : undefined}
          >
            <ArrowDown size={11} className="animate-bounce text-crimson" /> Scroll to fly through window
          </div>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-full border border-ink/15 bg-white p-1.5 shadow-[0_12px_36px_rgba(17,17,19,0.16)]">
            <MagneticWrap>
              <button
                onClick={() => navigate('/contact')}
                data-cursor="EXPLORE"
                className="btn-ink !px-4 !py-2 !text-[10.5px] sm:!px-5 sm:!py-2.5"
              >
                Get a Free Quote <ArrowRight size={13} />
              </button>
            </MagneticWrap>
            <MagneticWrap>
              <a
                href={PHONE_TEL}
                data-cursor="CALL"
                className="btn-crimson pulse-crimson !px-4 !py-2 !text-[10.5px] sm:!px-5 sm:!py-2.5"
              >
                <PhoneCall size={13} /> Call {PHONE_DISPLAY}
              </a>
            </MagneticWrap>
          </div>
        </div>

        {/* Subtle 1-Click First Section Backup & Revert Corner Switcher */}
        <div className="pointer-events-auto absolute right-3 top-[64px] z-30 sm:bottom-6 sm:right-5 sm:top-auto">
          <button
            type="button"
            onClick={toggleHeroVersion}
            data-cursor="VIEW"
            title={
              heroMode === 'v2'
                ? 'Revert to saved original v1 circular sky window hero'
                : 'Restore real aircraft window fly-through hero'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink shadow-sm transition hover:border-crimson hover:text-crimson"
          >
            {heroMode === 'v2' ? (
              <>
                <RotateCcw size={11} className="text-crimson" /> Revert Hero v1
              </>
            ) : (
              <>
                <Plane size={11} className="text-crimson" /> Restore Aircraft Hero
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  )
}
