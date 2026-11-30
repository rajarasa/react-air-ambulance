import { Suspense, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Globe2 } from 'lucide-react'
import { COVERAGE, LOCATIONS, LOCATION_CORRIDORS, img } from '../data/content'
import { useRouter } from '../hooks/useRouter'

gsap.registerPlugin(ScrollTrigger)

const RADIUS = 2.35

function latLonToVec3(lat: number, lon: number, r = RADIUS): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

const HUB_HYD = { lat: 17.385, lon: 78.4867 }
const FLIGHT_TARGETS = [
  { lat: 51.5072, lon: -0.1276 },
  { lat: 25.2048, lon: 55.2708 },
  { lat: 1.3521, lon: 103.8198 },
  { lat: 40.7128, lon: -74.006 },
  { lat: -33.8688, lon: 151.2093 },
  { lat: 35.6762, lon: 139.6503 },
  { lat: -1.2921, lon: 36.8219 },
  { lat: 28.6139, lon: 77.209 },
  { lat: 19.076, lon: 72.8777 },
]

function FlightArc({ to, delay }: { to: { lat: number; lon: number }; delay: number }) {
  const { curve, lineObj } = useMemo(() => {
    const start = latLonToVec3(HUB_HYD.lat, HUB_HYD.lon, RADIUS * 1.006)
    const end = latLonToVec3(to.lat, to.lon, RADIUS * 1.006)
    const dist = start.distanceTo(end)
    const mid = start.clone().add(end).multiplyScalar(0.5)
    mid.setLength(RADIUS * (1.06 + dist * 0.14))
    const c = new THREE.QuadraticBezierCurve3(start, mid, end)
    const geo = new THREE.BufferGeometry().setFromPoints(c.getPoints(56))
    const mat = new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.42 })
    return { curve: c, lineObj: new THREE.Line(geo, mat) }
  }, [to.lat, to.lon])

  const pulseRef = useRef<THREE.Mesh>(null)

  useLayoutEffect(() => {
    return () => {
      lineObj.geometry.dispose()
      ;(lineObj.material as THREE.Material).dispose()
    }
  }, [lineObj])

  useFrame(({ clock }) => {
    if (!pulseRef.current) return
    const t = ((clock.elapsedTime * 0.24 + delay) % 1 + 1) % 1
    pulseRef.current.position.copy(curve.getPointAt(t))
  })

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color="#C81E1E" />
      </mesh>
    </group>
  )
}

function AtmosphereRim() {
  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { glowColor: { value: new THREE.Color('#DCE8F8') } },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 glowColor;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            gl_FragColor = vec4(glowColor, 1.0) * clamp(intensity, 0.0, 0.78);
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  )

  useLayoutEffect(() => () => shaderMat.dispose(), [shaderMat])

  return (
    <mesh material={shaderMat}>
      <sphereGeometry args={[RADIUS * 1.1, 64, 64]} />
    </mesh>
  )
}

function EarthSphere({
  focusCity,
  zoomRef,
}: {
  focusCity: { lat: number; lon: number }
  zoomRef: React.MutableRefObject<number>
}) {
  const globeRef = useRef<THREE.Group>(null)
  const { camera } = useThree()
  const earthMap = useLoader(THREE.TextureLoader, img('earth-satellite.jpg'))

  useLayoutEffect(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace
    earthMap.anisotropy = 8
    earthMap.needsUpdate = true
  }, [earthMap])

  useFrame(({ clock }, delta) => {
    if (!globeRef.current) return
    const damp = 1 - Math.exp(-3.8 * Math.min(delta, 0.05))
    const targetRotY = -((focusCity.lon + 90) * Math.PI) / 180 + Math.sin(clock.elapsedTime * 0.15) * 0.04
    const targetRotX = (focusCity.lat * Math.PI) / 180
    globeRef.current.rotation.y = THREE.MathUtils.lerp(globeRef.current.rotation.y, targetRotY, damp)
    globeRef.current.rotation.x = THREE.MathUtils.lerp(globeRef.current.rotation.x, targetRotX, damp)

    // Smooth camera dive into Earth as user scrolls through Global chapter
    const targetCamZ = 7.4 - zoomRef.current * 1.65
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, damp)
  })

  return (
    <group ref={globeRef}>
      <mesh>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshStandardMaterial map={earthMap} roughness={0.58} metalness={0.12} />
      </mesh>
      <AtmosphereRim />
      {[HUB_HYD, ...FLIGHT_TARGETS].map((pt, idx) => {
        const pos = latLonToVec3(pt.lat, pt.lon, RADIUS * 1.008)
        const isHub = idx === 0
        return (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[isHub ? 0.058 : 0.034, 12, 12]} />
            <meshBasicMaterial color={isHub ? '#C81E1E' : '#FFFFFF'} />
          </mesh>
        )
      })}
      {FLIGHT_TARGETS.map((pt, idx) => (
        <FlightArc key={idx} to={pt} delay={idx / FLIGHT_TARGETS.length} />
      ))}
    </group>
  )
}

const FEATURED_CITY_SLUGS = [
  'hyderabad',
  'delhi',
  'mumbai',
  'chennai',
  'bangalore',
  'dubai',
  'london',
  'new-york',
  'singapore',
]

export default function RealisticGlobe3D() {
  const sectionRef = useRef<HTMLElement>(null)
  const globeStageRef = useRef<HTMLDivElement>(null)
  const titleBgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef(0)

  const [corridorTab, setCorridorTab] = useState<'Domestic' | 'International'>('Domestic')
  const [selectedSlug, setSelectedSlug] = useState('hyderabad')
  const { navigate } = useRouter()

  const selectedCity = LOCATIONS.find((l) => l.slug === selectedSlug) ?? LOCATIONS[0]
  const featuredCities = FEATURED_CITY_SLUGS.map(
    (slug) => LOCATIONS.find((l) => l.slug === slug)!
  ).filter((c) => c && c.category === corridorTab)

  const activeRoutes =
    LOCATION_CORRIDORS.find((c) =>
      corridorTab === 'Domestic' ? c.id === 'india' : c.id !== 'india'
    )?.items ?? []

  // Smooth Z-Depth Dive Into Global Earth without Dimming Interactive Card
  useLayoutEffect(() => {
    const section = sectionRef.current
    const globeStage = globeStageRef.current
    const titleBg = titleBgRef.current
    if (!section || !globeStage || !titleBg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 25%',
            scrub: 0.6,
            onUpdate: (self) => {
              zoomRef.current = self.progress
            },
          },
        })

        tl.fromTo(
          titleBg,
          { scale: 0.9, opacity: 0.08 },
          { scale: 2.2, opacity: 0.02, ease: 'none', duration: 1 },
          0
        )

        tl.fromTo(
          globeStage,
          { scale: 0.94 },
          { scale: 1.06, ease: 'none', duration: 1 },
          0
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="coverage">
      <section
        ref={sectionRef}
        className="relative z-10 flex flex-col justify-center overflow-hidden bg-obsidian py-24 text-white lg:py-28"
      >
        {/* Giant "GLOBAL" Background Typography */}
        <div
          ref={titleBgRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display font-extrabold uppercase tracking-[-0.04em] text-white/[0.06] will-change-transform"
          style={{ fontSize: 'clamp(4.5rem, 18vw, 16rem)', lineHeight: 0.85 }}
          aria-hidden="true"
        >
          GLOBAL
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="eyebrow mb-2">{COVERAGE.eyebrow}</p>
              <h2
                className="font-display font-light leading-[1.06] tracking-[-0.03em] text-white"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.2rem)' }}
              >
                {COVERAGE.title}
              </h2>
            </div>

            <div className="inline-flex self-start rounded-full border border-white/15 bg-obsidian-elevated p-1">
              {(['Domestic', 'International'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setCorridorTab(tab)
                    const first = LOCATIONS.find((l) => l.category === tab)
                    if (first) setSelectedSlug(first.slug)
                  }}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                    corridorTab === tab ? 'bg-white text-obsidian' : 'text-silver hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Spacious 2-Column Layout with min-w-0 to Prevent Mobile Clipping */}
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            {/* Photorealistic Satellite 3D Earth */}
            <div
              ref={globeStageRef}
              className="relative h-[300px] w-full min-w-0 will-change-transform sm:h-[400px] lg:col-span-6 lg:h-[520px]"
            >
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 7.2], fov: 42 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              >
                <ambientLight intensity={0.95} />
                <directionalLight position={[6, 4, 6]} intensity={2.1} color="#FFFFFF" />
                <directionalLight position={[-5, -3, -3]} intensity={0.65} color="#B8C4D4" />
                <Suspense fallback={null}>
                  <EarthSphere
                    focusCity={{ lat: selectedCity.lat, lon: selectedCity.lon }}
                    zoomRef={zoomRef}
                  />
                </Suspense>
              </Canvas>

              <div className="pointer-events-none absolute bottom-2 left-2 rounded-full border border-white/15 bg-obsidian/80 px-3.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-silver backdrop-blur-md">
                FOCUS: {selectedCity.city} · {selectedCity.lat.toFixed(2)}°N, {selectedCity.lon.toFixed(2)}°E
              </div>
            </div>

            {/* Right Interactive City Switcher & Hub Card */}
            <div ref={contentRef} className="min-w-0 space-y-5 lg:col-span-6">
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                  <Globe2 size={12} className="text-crimson" /> Select hub to rotate globe
                </div>
                <div className="flex flex-wrap gap-2">
                  {featuredCities.map((c) => (
                    <button
                      key={c.slug}
                      onClick={() => setSelectedSlug(c.slug)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                        selectedSlug === c.slug
                          ? 'border-crimson bg-crimson text-white'
                          : 'border-white/15 bg-obsidian-elevated text-silver hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {c.city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="card-obsidian p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                      {selectedCity.airport}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {selectedCity.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                    {selectedCity.responseTime}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-silver sm:text-sm">{selectedCity.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedCity.hospitals.map((h) => (
                    <span key={h} className="tag-dark !px-2.5 !py-0.5 !text-[10px]">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <button
                    onClick={() => navigate(`/locations/${selectedCity.slug}`)}
                    className="btn-crimson !px-5 !py-2.5 !text-[11px]"
                  >
                    Open {selectedCity.city} Page <ArrowUpRight size={13} />
                  </button>
                  <button
                    onClick={() => navigate('/contact')}
                    className="btn-outline-dark !px-5 !py-2.5 !text-[11px]"
                  >
                    Dispatch Quote
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {activeRoutes.slice(0, 6).map((r) => (
                  <button
                    key={r.title}
                    onClick={() => navigate(`/locations/${r.slug}`)}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-elevated px-3 py-2 text-left text-[11px] text-silver transition hover:border-crimson hover:text-white"
                  >
                    <span className="truncate">{r.title.replace('Air Ambulance in ', '')}</span>
                    <ArrowUpRight size={11} className="shrink-0 text-crimson" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
