import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function createCloudPuffTexture(): THREE.CanvasTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  // Subtle ambient warm shadow underbelly (slate-violet/taupe) for real 3D cumulus volume
  const baseShadow = [
    { x: 0.5, y: 0.64, r: 0.34, c0: 'rgba(66,78,98,0.68)', c1: 'rgba(92,102,120,0.34)' },
    { x: 0.3, y: 0.63, r: 0.24, c0: 'rgba(72,82,102,0.58)', c1: 'rgba(100,110,128,0.25)' },
    { x: 0.7, y: 0.62, r: 0.25, c0: 'rgba(68,78,98,0.58)', c1: 'rgba(96,106,124,0.25)' },
  ]

  for (const s of baseShadow) {
    const cx = s.x * size
    const cy = s.y * size
    const rad = s.r * size
    const g = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad)
    g.addColorStop(0, s.c0)
    g.addColorStop(0.6, s.c1)
    g.addColorStop(1, 'rgba(66,78,98,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, rad, 0, Math.PI * 2)
    ctx.fill()
  }

  // Sunlit sculpted ivory/gold cumulus crown puffs on upper hemisphere
  const crowns = [
    { x: 0.5, y: 0.44, r: 0.28, c0: 'rgba(255,252,244,0.92)', c1: 'rgba(247,232,210,0.52)' },
    { x: 0.33, y: 0.48, r: 0.22, c0: 'rgba(255,248,236,0.85)', c1: 'rgba(238,220,198,0.42)' },
    { x: 0.67, y: 0.47, r: 0.23, c0: 'rgba(255,249,238,0.88)', c1: 'rgba(240,223,202,0.45)' },
    { x: 0.43, y: 0.34, r: 0.2, c0: 'rgba(255,254,250,0.95)', c1: 'rgba(252,240,222,0.48)' },
    { x: 0.58, y: 0.35, r: 0.19, c0: 'rgba(255,252,245,0.9)', c1: 'rgba(248,234,214,0.44)' },
  ]

  for (const l of crowns) {
    const cx = l.x * size
    const cy = l.y * size
    const rad = l.r * size
    const g = ctx.createRadialGradient(cx, cy - rad * 0.12, rad * 0.05, cx, cy, rad)
    g.addColorStop(0, l.c0)
    g.addColorStop(0.52, l.c1)
    g.addColorStop(1, 'rgba(255,248,238,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, rad, 0, Math.PI * 2)
    ctx.fill()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function SkyAtmosphereBackdrop() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color('#16263A') },
          uMid: { value: new THREE.Color('#537294') },
          uHorizon: { value: new THREE.Color('#E8C396') },
          uSun: { value: new THREE.Color('#FFF1CF') },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.9999, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uTop;
          uniform vec3 uMid;
          uniform vec3 uHorizon;
          uniform vec3 uSun;
          varying vec2 vUv;
          void main() {
            float y = vUv.y;
            vec3 sky = mix(uHorizon, uMid, smoothstep(0.18, 0.56, y));
            sky = mix(sky, uTop, smoothstep(0.52, 0.98, y));
            float sunDist = distance(vUv, vec2(0.7, 0.46));
            sky = mix(sky, uSun, smoothstep(0.45, 0.0, sunDist) * 0.52);
            gl_FragColor = vec4(sky, 1.0);
          }
        `,
        depthTest: false,
        depthWrite: false,
      }),
    []
  )

  useLayoutEffect(() => () => mat.dispose(), [mat])

  return (
    <mesh material={mat} frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  )
}

interface CloudNode {
  x: number
  y: number
  z: number
  scaleX: number
  scaleY: number
  rotZ: number
  spin: number
  speed: number
  baseOpacity: number
}

function VolumetricCloudDeck({
  scrollProgressRef,
  mouseRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
}) {
  const texture = useMemo(() => createCloudPuffTexture(), [])
  const planeGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), [])
  const groupRef = useRef<THREE.Group>(null)
  const { camera } = useThree()

  const { nodes, materials } = useMemo(() => {
    const items: CloudNode[] = []
    const mats: THREE.MeshBasicMaterial[] = []
    const count = 82

    let seed = 73
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < count; i++) {
      const isCirrus = i >= 68
      // Keep cumulus sea deck cleanly BELOW camera horizon (y = -2.2 .. -0.55) so cobalt/golden sky stays crisp above!
      const x = (rand() - 0.5) * (isCirrus ? 24 : 28)
      const y = isCirrus ? 0.65 + rand() * 1.4 : -0.52 - rand() * 1.65
      // Wrap clouds between z=-36 and z=-1.5 so large clouds never slam straight over camera lens!
      const z = -36 + (i / count) * 34
      const w = isCirrus ? 6.5 + rand() * 5 : 2.8 + rand() * 3.4
      const h = isCirrus ? w * 0.24 : w * (0.46 + rand() * 0.18)
      const warmth = rand()
      const tint = new THREE.Color().setRGB(
        0.96 + warmth * 0.04,
        0.9 + warmth * 0.07,
        0.84 + warmth * 0.1
      )

      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        color: tint,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      })
      mats.push(mat)

      items.push({
        x,
        y,
        z,
        scaleX: w,
        scaleY: h,
        rotZ: (rand() - 0.5) * 0.22,
        spin: (rand() - 0.5) * 0.02,
        speed: (isCirrus ? 0.9 : 2.1) + rand() * 1.15,
        baseOpacity: isCirrus ? 0.22 + rand() * 0.18 : 0.72 + rand() * 0.24,
      })
    }

    return { nodes: items, materials: mats }
  }, [texture])

  const meshRefs = useRef<(THREE.Mesh | null)[]>([])

  useLayoutEffect(() => {
    return () => {
      texture.dispose()
      planeGeo.dispose()
      materials.forEach((m) => m.dispose())
    }
  }, [texture, planeGeo, materials])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollProgressRef.current
    const scrollBoost = 1 + p * 3.2

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      n.z += n.speed * scrollBoost * dt
      if (n.z > -1.2) {
        n.z = -35.8
      }

      const mesh = meshRefs.current[i]
      if (mesh) {
        mesh.position.z = n.z
        mesh.rotation.z += n.spin * dt

        const farFade = THREE.MathUtils.smoothstep(n.z, -35.8, -26)
        const nearFade = 1 - THREE.MathUtils.smoothstep(n.z, -4.8, -1.2)
        materials[i].opacity = n.baseOpacity * farFade * nearFade
      }
    }

    const damp = 1 - Math.exp(-5 * dt)
    const targetCamY = 0.38 - p * 0.22 + mouseRef.current.y * 0.16
    const targetCamX = mouseRef.current.x * 0.24
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, damp)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, damp)
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -mouseRef.current.x * 0.032, damp)
  })

  return (
    <group ref={groupRef}>
      {nodes.map((n, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el
          }}
          geometry={planeGeo}
          material={materials[idx]}
          position={[n.x, n.y, n.z]}
          scale={[n.scaleX, n.scaleY, 1]}
          rotation={[0, 0, n.rotZ]}
        />
      ))}
    </group>
  )
}

export default function HeroVolumetricClouds({
  scrollProgressRef,
  mouseRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1]"
      style={{
        background: 'linear-gradient(180deg, #16263A 0%, #537294 50%, #E8C396 100%)',
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.38, 4.5], fov: 50, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <SkyAtmosphereBackdrop />
        <VolumetricCloudDeck scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
      </Canvas>
    </div>
  )
}
