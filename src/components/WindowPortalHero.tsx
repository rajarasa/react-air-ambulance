import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, PhoneCall, Plane, RotateCcw } from 'lucide-react'
import { HERO, PHONE_DISPLAY, PHONE_TEL, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { MagneticWrap } from './ui'

gsap.registerPlugin(ScrollTrigger)

const HeroVolumetricClouds = lazy(() => import('./HeroVolumetricClouds'))

const HERO_BACKUP_KEY = 'react_hero_v1_backup'
const HERO_MODE_KEY = 'react_hero_mode'

const HERO_V1_SNAPSHOT = {
  version: 'v1',
  badge: HERO.badge,
  leftTitle: 'When Every Second',
  rightTitle: 'Counts, We REACT',
  emergedTitle: 'Hospital-grade critical care across borders.',
  hint: 'Scroll to fly through window',
}

type HeroMode = 'v2' | 'v1'

export default function WindowPortalHero() {
  const containerRef = useRef<HTMLElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)
  const v1WallRef = useRef<HTMLDivElement>(null)
  const v1EllipseRef = useRef<SVGEllipseElement>(null)
  const aircraftLayerRef = useRef<HTMLDivElement>(null)
  const aircraftImgRef = useRef<HTMLImageElement>(null)
  const jetWindowMaskRef = useRef<SVGEllipseElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const windowFrameRef = useRef<HTMLDivElement>(null)
  const flLabelRef = useRef<HTMLSpanElement>(null)
  const leftTextRef = useRef<HTMLDivElement>(null)
  const rightTextRef = useRef<HTMLDivElement>(null)
  const emergedRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)

  const scrollProgressRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const { navigate } = useRouter()

  const [heroMode, setHeroMode] = useState<HeroMode>(() => {
    try {
      const saved = localStorage.getItem(HERO_MODE_KEY)
      return saved === 'v1' ? 'v1' : 'v2'
    } catch {
      return 'v2'
    }
  })

  // Store immutable v1 backup snapshot automatically on mount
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

  // Subtle 3D mouse-parallax for desktop pointer-fine users
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = parallaxRef.current
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseRef.current = { x: nx, y: ny }

    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const rx = (-ny * 1.3).toFixed(2)
    const ry = (nx * 1.6).toFixed(2)
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`
  }

  const handleMouseLeave = () => {
    mouseRef.current = { x: 0, y: 0 }
    if (parallaxRef.current) {
      parallaxRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)'
    }
  }

  useLayoutEffect(() => {
    const container = containerRef.current
    const v1Wall = v1WallRef.current
    const v1Ellipse = v1EllipseRef.current
    const aircraftLayer = aircraftLayerRef.current
    const aircraftImg = aircraftImgRef.current
    const jetHole = jetWindowMaskRef.current
    const scrim = scrimRef.current
    const win = windowFrameRef.current
    const flLabel = flLabelRef.current
    const left = leftTextRef.current
    const right = rightTextRef.current
    const emerged = emergedRef.current
    const hint = scrollHintRef.current
    if (!container || !win || !left || !right || !emerged) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Base oval dimensions locked to windowFrameRef layout size (invariant under scale)
    const getBaseRadii = () => ({
      rx: Math.max(120, win.offsetWidth * 0.5),
      ry: Math.max(160, win.offsetHeight * 0.5),
    })

    const syncV2UnifiedWindow = (rx: number, ry: number, cyPct: number, bezelOpacity: number, layerOpacity: number) => {
      const { rx: baseRx, ry: baseRy } = getBaseRadii()
      if (jetHole) {
        jetHole.setAttribute('cx', '50%')
        jetHole.setAttribute('cy', `${cyPct.toFixed(2)}%`)
        jetHole.setAttribute('rx', `${Math.max(0, rx).toFixed(1)}`)
        jetHole.setAttribute('ry', `${Math.max(0, ry).toFixed(1)}`)
      }
      if (aircraftLayer) {
        gsap.set(aircraftLayer, { opacity: layerOpacity, clearProps: 'filter' })
      }
      const scaleX = rx / baseRx
      const scaleY = ry / baseRy
      const offsetY = ((cyPct - 50) / 100) * window.innerHeight
      gsap.set(win, {
        scaleX: Math.max(0.05, scaleX),
        scaleY: Math.max(0.05, scaleY),
        y: offsetY,
        opacity: bezelOpacity,
        clearProps: 'filter',
      })
    }

    const syncV1Aperture = (s: number, layerOpacity: number) => {
      const { rx: baseRx, ry: baseRy } = getBaseRadii()
      if (v1Ellipse) {
        v1Ellipse.setAttribute('rx', `${(baseRx * s).toFixed(1)}`)
        v1Ellipse.setAttribute('ry', `${(baseRy * s).toFixed(1)}`)
      }
      if (v1Wall) gsap.set(v1Wall, { opacity: layerOpacity, clearProps: 'filter' })
      gsap.set(win, { scaleX: s, scaleY: s, y: 0, opacity: layerOpacity, clearProps: 'filter' })
    }

    const resetInitialVisuals = () => {
      scrollProgressRef.current = 0
      gsap.set(left, { y: 0, x: 0, opacity: 1, clearProps: 'filter' })
      gsap.set(right, { y: 0, x: 0, opacity: 1, clearProps: 'filter' })
      if (hint) gsap.set(hint, { y: 0, opacity: 1, clearProps: 'filter' })
      if (scrim) gsap.set(scrim, { opacity: 0 })
      gsap.set(emerged, { opacity: 0, scale: 0.95, y: 16 })

      if (heroMode === 'v2') {
        if (v1Wall) gsap.set(v1Wall, { opacity: 0 })
        if (aircraftImg) gsap.set(aircraftImg, { scale: 1, clearProps: 'filter' })
        if (flLabel) gsap.set(flLabel, { opacity: 0 })
        syncV2UnifiedWindow(0, 0, 54.5, 0, 1)
      } else {
        if (aircraftLayer) gsap.set(aircraftLayer, { opacity: 0 })
        if (flLabel) gsap.set(flLabel, { opacity: 1, clearProps: 'filter' })
        syncV1Aperture(1, 1)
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
            scrub: 0.1,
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
              gsap.set([left, right, win], { clearProps: 'filter' })
              if (aircraftImg) gsap.set(aircraftImg, { clearProps: 'filter' })
            },
            onRefresh: (self) => {
              if (self.progress <= 0.008) resetInitialVisuals()
            },
          },
        })

        // Fast vertical lift-fade (0% - 18% scroll) so headlines never clash over zoomed fuselage
        tl.to(left, { y: -16, opacity: 0, ease: 'power2.in', duration: 0.16 }, 0)
        tl.to(right, { y: -16, opacity: 0, ease: 'power2.in', duration: 0.16 }, 0)
        if (hint) tl.to(hint, { y: 8, opacity: 0, duration: 0.12 }, 0)

        if (heroMode === 'v2') {
          const portalState = { p: 0 }

          // Cap jet zoom strictly <= 1.82x (razor-sharp HD, zero pixelation on hull/engines)
          if (aircraftImg) {
            tl.fromTo(
              aircraftImg,
              { scale: 1 },
              { scale: 1.82, ease: 'power2.inOut', duration: 0.34 },
              0
            )
          }

          // ONE Unified Window:
          // 0% -> 18%: Zoom approaches center passenger window (#4 at 50%, 54.5%)
          // 18% -> 58%: Single window expands out of passenger window bezel -> cabin FL410 vista (3D Volumetric Clouds inside)
          // 58% -> 84%: Same single window expands past screen edges and fades bezel cleanly into open 3D clouds
          tl.to(
            portalState,
            {
              p: 1,
              ease: 'none',
              duration: 1,
              onUpdate: () => {
                const t = portalState.p
                const { rx: baseRx, ry: baseRy } = getBaseRadii()
                const diag = Math.hypot(window.innerWidth, window.innerHeight) * 0.72

                if (t < 0.16) {
                  syncV2UnifiedWindow(0, 0, 54.5, 0, 1)
                } else if (t < 0.56) {
                  const local = (t - 0.16) / 0.4
                  const eased = local * (2 - local)
                  const rx = 20 + (baseRx - 20) * eased
                  const ry = 30 + (baseRy - 30) * eased
                  const cyPct = 54.5 - 4.5 * eased
                  const bezelAlpha = Math.min(1, local * 2.2)
                  syncV2UnifiedWindow(rx, ry, cyPct, bezelAlpha, 1)
                } else if (t < 0.84) {
                  const local = (t - 0.56) / 0.28
                  const eased = local * local
                  const rx = baseRx + (diag - baseRx) * eased
                  const ry = baseRy + (diag * 1.15 - baseRy) * eased
                  const fade = local > 0.42 ? Math.max(0, 1 - (local - 0.42) / 0.45) : 1
                  syncV2UnifiedWindow(rx, ry, 50, fade, fade)
                } else {
                  syncV2UnifiedWindow(diag, diag * 1.15, 50, 0, 0)
                }
              },
            },
            0
          )

          if (flLabel) {
            tl.fromTo(flLabel, { opacity: 0 }, { opacity: 1, duration: 0.09 }, 0.34)
            tl.to(flLabel, { opacity: 0, duration: 0.08 }, 0.58)
          }
        } else {
          // v1 Classic Reverted Snapshot Mode: Expanding stationary cabin window into 3D clouds
          const apertureState = { t: 0 }
          if (flLabel) tl.to(flLabel, { opacity: 0, duration: 0.12 }, 0.38)

          tl.to(
            apertureState,
            {
              t: 1,
              ease: 'power2.inOut',
              duration: 0.68,
              onUpdate: () => {
                const p = apertureState.t
                const s = 1 + p * 5.6
                const fade = p > 0.68 ? Math.max(0, 1 - (p - 0.68) / 0.32) : 1
                syncV1Aperture(s, fade)
              },
            },
            0.05
          )
        }

        if (scrim) tl.fromTo(scrim, { opacity: 0 }, { opacity: 1, ease: 'power2.out', duration: 0.18 }, 0.72)

        tl.fromTo(
          emerged,
          { opacity: 0, scale: 0.95, y: 16 },
          { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.18 },
          0.78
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
        <div
          ref={parallaxRef}
          style={{ transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          className="absolute inset-0 will-change-transform"
        >
          {/* Real Three.js 3D Volumetric Sunlit Clouds Moving in Z-Space */}
          <Suspense
            fallback={
              <div
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background: 'linear-gradient(180deg, #27364A 0%, #8BA2B9 48%, #F3DEC2 100%)',
                }}
              />
            }
          >
            <HeroVolumetricClouds scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
          </Suspense>

          {/* Lightened Sky Readability Scrim Revealed Smoothly After Flying Through Window */}
          <div
            ref={scrimRef}
            className="pointer-events-none absolute inset-0 z-[8] bg-gradient-to-b from-obsidian/28 via-obsidian/15 to-obsidian/38 opacity-0"
          />

          {/* v1 Backup Wall Mode (Used ONLY when user switches via Revert Hero v1) */}
          <div
            ref={v1WallRef}
            className={`pointer-events-none absolute inset-0 z-10 ${
              isRealJetStart ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <svg className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <mask id="react-v1-window-mask">
                  <rect width="100%" height="100%" fill="white" />
                  <ellipse ref={v1EllipseRef} cx="50%" cy="50%" rx="14%" ry="27%" fill="black" />
                </mask>
              </defs>
              <rect width="100%" height="100%" fill="#EAE6DF" mask="url(#react-v1-window-mask)" />
            </svg>
          </div>

          {/* Unified Real Aircraft Visual (<= 1.82x HD Zoom) with Integrated Fuselage Window Opening */}
          <div
            ref={aircraftLayerRef}
            data-cursor="FLY"
            className={`pointer-events-none absolute inset-0 z-[12] overflow-hidden ${
              isRealJetStart ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <mask id="jet-fuselage-window-mask">
                  <rect width="100%" height="100%" fill="white" />
                  <ellipse ref={jetWindowMaskRef} cx="50%" cy="54.5%" rx="0" ry="0" fill="black" />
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
                  transformOrigin: '50% 54.5%',
                  filter: 'brightness(1.22) contrast(1.04) saturate(1.1)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/38 via-transparent to-obsidian/38" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/18 via-transparent to-obsidian/32" />
            </div>
          </div>

          {/* Single Unified Cabin Window Bezel Hugging Exact Opening Rim */}
          <div className="pointer-events-none absolute inset-0 z-[14] flex items-center justify-center overflow-hidden">
            <div
              ref={windowFrameRef}
              className={`relative h-[34dvh] max-h-[460px] w-[56vw] max-w-[340px] rounded-[9999px] will-change-transform sm:h-[44dvh] md:h-[54dvh] md:w-[350px] ${
                isRealJetStart ? 'opacity-0' : 'opacity-100'
              }`}
              style={{
                boxShadow:
                  'inset 0 20px 40px rgba(17,17,19,0.28), inset 0 -10px 24px rgba(255,255,255,0.42)',
              }}
            >
              <div className="absolute -inset-2.5 rounded-[9999px] border-[10px] border-[#F6F3EE] shadow-[0_10px_32px_rgba(17,17,19,0.22)] sm:-inset-3 sm:border-[12px]" />
              <div className="absolute -inset-0.5 rounded-[9999px] border border-[#C9C1B5]" />
              <div
                className="absolute inset-0 rounded-[9999px]"
                style={{
                  background:
                    'linear-gradient(128deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.05) 36%, transparent 56%)',
                }}
              />
              <div className="absolute left-1/2 top-3 h-1.5 w-12 -translate-x-1/2 rounded-full bg-[#D8D1C6]/80" />
              <div className="absolute bottom-3.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink/35" />
              <div className="flex h-full items-center justify-center">
                <span
                  ref={flLabelRef}
                  className="font-mono text-[9.5px] font-medium uppercase tracking-[0.28em] text-white/95 drop-shadow"
                >
                  REACT AIR AMBULANCE
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="film-grain pointer-events-none absolute inset-0 z-[16]" />

        {/* Initial Split Editorial Headlines (Lift cleanly upward 0% -> 18% scroll) */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pb-32 pt-20 md:flex-row md:items-center md:px-10 md:py-0 ${
            isRealJetStart ? 'text-white' : 'text-ink'
          }`}
        >
          <div ref={leftTextRef} className="max-w-xs will-change-transform lg:max-w-md">
            <div
              className={`mb-1.5 inline-flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] md:mb-2 md:text-[10px] ${
                isRealJetStart ? 'text-white drop-shadow-[0_2px_10px_rgba(10,14,22,0.75)]' : 'text-warmgrey'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" />
              <span>{HERO.badge}</span>
            </div>
            <h1
              className={`font-display font-light leading-[0.98] tracking-[-0.03em] ${
                isRealJetStart ? 'text-white drop-shadow-[0_4px_18px_rgba(10,14,22,0.68)]' : 'text-ink'
              }`}
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              When Every
              <span className="block font-bold">Second</span>
            </h1>
            <p
              className={`mt-3 hidden max-w-[260px] text-xs font-medium leading-relaxed lg:block sm:text-sm ${
                isRealJetStart ? 'text-white drop-shadow-[0_2px_10px_rgba(10,14,22,0.78)]' : 'text-warmgrey'
              }`}
            >
              Doctor-led medical transfers across borders.
            </p>
          </div>

          <div
            ref={rightTextRef}
            className="mb-4 self-end text-right will-change-transform md:mb-0 md:max-w-xs md:self-center lg:max-w-md"
          >
            <p
              className={`mb-2 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.2em] md:block ${
                isRealJetStart ? 'text-white drop-shadow-[0_2px_10px_rgba(10,14,22,0.75)]' : 'text-warmgrey'
              }`}
            >
              USA · UK · UAE · EUROPE · ASIA · GLOBAL
            </p>
            <p
              className={`font-display font-light leading-[0.98] tracking-[-0.03em] ${
                isRealJetStart ? 'text-white drop-shadow-[0_4px_18px_rgba(10,14,22,0.68)]' : 'text-ink'
              }`}
              style={{ fontSize: 'clamp(1.75rem, 4.1vw, 4.25rem)' }}
            >
              Counts,
              <span
                className={`block font-bold ${
                  isRealJetStart ? 'text-[#FF4747] drop-shadow-[0_2px_14px_rgba(0,0,0,0.72)]' : 'text-crimson'
                }`}
              >
                We REACT
              </span>
            </p>
            <p
              className={`ml-auto mt-3 hidden max-w-[260px] text-xs font-medium leading-relaxed lg:block sm:text-sm ${
                isRealJetStart ? 'text-white drop-shadow-[0_2px_10px_rgba(10,14,22,0.78)]' : 'text-warmgrey'
              }`}
            >
              18-minute average command dispatch · Bed-to-bed critical care.
            </p>
          </div>
        </div>

        {/* Mid-Sky Emerged Statement — Over Real 3D Volumetric Cloudscape */}
        <div
          ref={emergedRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1320px] flex-col justify-center px-5 pb-20 opacity-0 will-change-transform sm:px-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.26em] text-white/95 drop-shadow">
              REACT AIR AMBULANCE INTERNATIONAL
            </p>
            <h2
              className="mt-2 font-display font-light leading-[1.05] tracking-[-0.03em] text-white drop-shadow-md"
              style={{ fontSize: 'clamp(1.8rem, 4.3vw, 3.65rem)' }}
            >
              Hospital-grade <span className="font-bold">critical care</span> across borders.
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
