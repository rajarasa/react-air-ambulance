import { Suspense, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { img } from '../data/content'

function SkyAtmosphereDome({ scrollProgressRef }: { scrollProgressRef: React.MutableRefObject<number> }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uTop: { value: new THREE.Color('#1B304A') },
          uMid: { value: new THREE.Color('#6687A8') },
          uHorizon: { value: new THREE.Color('#F3D7B4') },
          uSun: { value: new THREE.Color('#FFF5DF') },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.9999, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uTop;
          uniform vec3 uMid;
          uniform vec3 uHorizon;
          uniform vec3 uSun;
          varying vec2 vUv;

          // Smooth procedural FBM for thin sunlit FL410 cirrus streaks
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }
          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p *= 2.04;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            float y = vUv.y;
            vec3 sky = mix(uHorizon, uMid, smoothstep(0.32, 0.64, y));
            sky = mix(sky, uTop, smoothstep(0.62, 0.98, y));

            // Warm sun scattering near distant cloud horizon
            float sunDist = distance(vUv, vec2(0.62, 0.48));
            sky = mix(sky, uSun, smoothstep(0.42, 0.0, sunDist) * 0.52);

            // Delicate high-altitude wispy cirrus streaks drifting softly across upper sky
            vec2 cirrusUv = vec2(vUv.x * 3.2 + uTime * 0.015, vUv.y * 7.5 - uTime * 0.008);
            float c = smoothstep(0.54, 0.82, fbm(cirrusUv)) * smoothstep(0.45, 0.72, y) * (1.0 - smoothstep(0.84, 0.98, y));
            sky = mix(sky, vec3(0.98, 0.95, 0.9), c * 0.28);

            gl_FragColor = vec4(sky, 1.0);
          }
        `,
        depthTest: false,
        depthWrite: false,
      }),
    []
  )

  useLayoutEffect(() => () => mat.dispose(), [mat])

  useFrame(({ clock }) => {
    mat.uniforms.uTime.value = clock.elapsedTime + scrollProgressRef.current * 4.0
  })

  return (
    <mesh material={mat} frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  )
}

function PhotorealCloudSea({
  scrollProgressRef,
  mouseRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
}) {
  const cloudTex = useLoader(THREE.TextureLoader, img('sky-clouds.jpg'))
  const { camera } = useThree()
  const travelRef = useRef(0)

  useLayoutEffect(() => {
    cloudTex.colorSpace = THREE.SRGBColorSpace
    cloudTex.wrapS = THREE.MirroredRepeatWrapping
    cloudTex.wrapT = THREE.MirroredRepeatWrapping
    cloudTex.anisotropy = 8
    cloudTex.needsUpdate = true
  }, [cloudTex])

  // Primary 3D horizon cumulus sea + higher wispy forward-moving haze layer
  const seaMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: cloudTex },
          uTravel: { value: 0 },
          uDriftX: { value: 0 },
          uHorizonColor: { value: new THREE.Color('#EED0AC') },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vDist;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vDist = -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uTravel;
          uniform float uDriftX;
          uniform vec3 uHorizonColor;
          varying vec2 vUv;
          varying float vDist;

          void main() {
            // Triangle-wave mirror keeps sampling continuously within cumulus sea [0.04..0.52] of sky-clouds.jpg (zero seams!)
            float yCycle = vUv.y * 2.1 - uTravel;
            float mirroredY = 1.0 - abs(mod(yCycle, 2.0) - 1.0);
            vec2 tiled = vec2(vUv.x * 2.4 + uDriftX, mirroredY * 0.48 + 0.04);
            vec4 tex = texture2D(uMap, tiled);

            // Distance atmospheric haze blends seamlessly into sunlit golden horizon
            float fog = smoothstep(9.0, 36.0, vDist);
            vec3 col = mix(tex.rgb, uHorizonColor, fog * 0.9);
            float alpha = 1.0 - smoothstep(24.0, 42.0, vDist);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    [cloudTex]
  )

  const mistMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: cloudTex },
          uTravel: { value: 0 },
          uHorizonColor: { value: new THREE.Color('#FFF2DE') },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vDist;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vDist = -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uTravel;
          uniform vec3 uHorizonColor;
          varying vec2 vUv;
          varying float vDist;

          void main() {
            float yCycle = vUv.y * 1.8 - uTravel * 1.45;
            float mirroredY = 1.0 - abs(mod(yCycle, 2.0) - 1.0);
            vec2 tiled = vec2(vUv.x * 2.0 - 0.15, mirroredY * 0.46 + 0.05);
            vec4 tex = texture2D(uMap, tiled);
            float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
            float wisp = smoothstep(0.58, 0.88, luma);
            float distFade = smoothstep(4.0, 12.0, vDist) * (1.0 - smoothstep(20.0, 36.0, vDist));
            gl_FragColor = vec4(mix(tex.rgb, uHorizonColor, 0.35), wisp * distFade * 0.34);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    [cloudTex]
  )

  useLayoutEffect(() => {
    return () => {
      seaMat.dispose()
      mistMat.dispose()
    }
  }, [seaMat, mistMat])

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = scrollProgressRef.current

    // Forward flight over real clouds in 3D Z-perspective, faster as camera flies out window
    const speed = 0.032 + p * 0.11
    travelRef.current += speed * dt

    seaMat.uniforms.uTravel.value = travelRef.current
    seaMat.uniforms.uDriftX.value = Math.sin(clock.elapsedTime * 0.08) * 0.05
    mistMat.uniforms.uTravel.value = travelRef.current

    const damp = 1 - Math.exp(-5 * dt)
    const targetCamY = 1.45 - p * 0.25 + mouseRef.current.y * 0.14
    const targetCamX = mouseRef.current.x * 0.25
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, damp)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, damp)
    camera.lookAt(mouseRef.current.x * 0.35, 0.12 - p * 0.12 + mouseRef.current.y * 0.15, -12)
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -mouseRef.current.x * 0.025, damp)
  })

  return (
    <group>
      {/* Continuous 3D cloud deck extending smoothly beneath camera to distant horizon */}
      <mesh position={[0, -0.55, -18]} rotation={[-Math.PI / 2, 0, 0]} material={seaMat}>
        <planeGeometry args={[68, 46, 1, 1]} />
      </mesh>
      {/* Elevated translucent cloud mist stratum passing faster overhead for 3D parallax */}
      <mesh position={[0, -0.15, -16]} rotation={[-Math.PI / 2, 0, 0]} material={mistMat}>
        <planeGeometry args={[64, 42, 1, 1]} />
      </mesh>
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
        background: 'linear-gradient(180deg, #1B304A 0%, #6687A8 48%, #F3D7B4 100%)',
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.45, 3.2], fov: 44, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <SkyAtmosphereDome scrollProgressRef={scrollProgressRef} />
        <Suspense fallback={null}>
          <PhotorealCloudSea scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  )
}
