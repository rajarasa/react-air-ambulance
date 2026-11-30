import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS } from '../data/content'
import { SectionHead } from './ui'

gsap.registerPlugin(ScrollTrigger)

const WAYPOINTS = [
  new THREE.Vector3(-1.2, 1.55, 0.2),
  new THREE.Vector3(0.75, 0.55, -0.35),
  new THREE.Vector3(-0.7, -0.55, 0.35),
  new THREE.Vector3(1.1, -1.55, 0.0),
]

function TimelineFlightScene({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(WAYPOINTS, false, 'catmullrom', 0.5), [])
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 90, 0.032, 12, false), [curve])
  const beaconRef = useRef<THREE.Group>(null)
  const ringsRef = useRef<(THREE.Mesh | null)[]>([])
  const pt = useMemo(() => new THREE.Vector3(), [])
  const tangent = useMemo(() => new THREE.Vector3(), [])
  const lookTarget = useMemo(() => new THREE.Vector3(), [])
  const smoothP = useRef(0)

  useLayoutEffect(() => () => tubeGeo.dispose(), [tubeGeo])

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    smoothP.current = THREE.MathUtils.lerp(smoothP.current, progressRef.current, 1 - Math.exp(-8 * dt))
    const u = Math.max(0, Math.min(1, smoothP.current))

    if (beaconRef.current) {
      curve.getPointAt(u, pt)
      curve.getTangentAt(u, tangent)
      beaconRef.current.position.copy(pt)
      lookTarget.copy(pt).add(tangent)
      beaconRef.current.lookAt(lookTarget)
      beaconRef.current.rotateZ(Math.sin(clock.elapsedTime * 2) * 0.14)
    }

    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return
      const stageP = idx / 3
      const proximity = Math.max(0, 1 - Math.abs(u - stageP) * 3.2)
      const s = 1 + proximity * 0.42
      ring.scale.setScalar(s)
      ring.rotation.y += dt * (0.9 + proximity * 1.8)
      ring.rotation.x = Math.sin(clock.elapsedTime + idx) * 0.25
    })
  })

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 5]} intensity={2.0} color="#FFFFFF" />
      <directionalLight position={[-4, -3, 2]} intensity={0.8} color="#E9E5DF" />

      {/* 3D Curved Evacuation Trajectory */}
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color="#111113" metalness={0.5} roughness={0.3} transparent opacity={0.22} />
      </mesh>

      {/* 4 Interactive 3D Metallic / Crimson Waypoint Rings */}
      {WAYPOINTS.map((wp, idx) => (
        <group key={idx} position={wp}>
          <mesh
            ref={(el) => {
              ringsRef.current[idx] = el
            }}
          >
            <torusGeometry args={[0.34, 0.036, 16, 40]} />
            <meshStandardMaterial color={idx === 0 || idx === 3 ? '#C81E1E' : '#111113'} metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color="#C81E1E" emissive="#C81E1E" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Moving 3D Telemetry Winged Beacon flying along the spline */}
      <group ref={beaconRef} scale={1.15}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.14, 0.56, 20]} />
          <meshPhysicalMaterial color="#FFFFFF" metalness={0.35} roughness={0.2} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, 0, -0.06]}>
          <boxGeometry args={[0.72, 0.025, 0.16]} />
          <meshStandardMaterial color="#C81E1E" metalness={0.3} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.1, -0.2]}>
          <boxGeometry args={[0.025, 0.2, 0.12]} />
          <meshStandardMaterial color="#111113" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </>
  )
}

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const [activeStep, setActiveStep] = useState(0)

  useLayoutEffect(() => {
    const sec = sectionRef.current
    if (!sec) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 65%',
        scrub: 0.25,
        onUpdate: (self) => {
          progressRef.current = self.progress
          setActiveStep(Math.min(PROCESS.steps.length - 1, Math.floor(self.progress * PROCESS.steps.length)))
        },
      })
    }, sec)

    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="relative z-10 bg-stone py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <SectionHead eyebrow={PROCESS.eyebrow} title={PROCESS.title} text={PROCESS.text} />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Sticky Real 3D Flight Trajectory Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative h-[380px] overflow-hidden rounded-3xl border border-ink/10 bg-alabaster shadow-sm sm:h-[480px]">
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 6.8], fov: 42 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              >
                <TimelineFlightScene progressRef={progressRef} />
              </Canvas>

              <div className="pointer-events-none absolute left-5 top-5 rounded-full border border-ink/10 bg-white/95 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink shadow-sm">
                STAGE 0{activeStep + 1} / 0{PROCESS.steps.length} · ACTIVE
              </div>
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-warmgrey">
                <span>60s Triage</span>
                <span>→</span>
                <span>Airborne ICU</span>
                <span>→</span>
                <span>Bed Handover</span>
              </div>
            </div>
          </div>

          {/* 3D Perspective Animated Step Cards */}
          <div className="space-y-6 lg:col-span-7" style={{ perspective: '1200px' }}>
            {PROCESS.steps.map((s, i) => {
              const isCurrent = activeStep === i
              return (
                <div
                  key={s.step}
                  onClick={() => setActiveStep(i)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all duration-500 sm:p-8 ${
                    isCurrent
                      ? 'scale-[1.01] border-crimson bg-white shadow-[0_20px_50px_rgba(17,17,19,0.09)]'
                      : 'border-ink/10 bg-white/75 opacity-85 hover:opacity-100'
                  }`}
                  style={{
                    transform: isCurrent
                      ? 'translateZ(0px) rotateX(0deg)'
                      : 'translateZ(-24px) rotateX(2deg)',
                  }}
                >
                  <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-crimson">
                      {s.step}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                        isCurrent ? 'bg-crimson text-white' : 'bg-stone text-warmgrey'
                      }`}
                    >
                      {isCurrent ? 'IN FLIGHT PHASE' : `PROTOCOL 0${i + 1}`}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-warmgrey sm:text-base">{s.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
