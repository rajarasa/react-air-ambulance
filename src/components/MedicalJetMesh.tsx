import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createSweptWingGeometry(
  span: number,
  rootChord: number,
  tipChord: number,
  sweepBack: number,
  thickness: number
) {
  const s = new THREE.Shape()
  s.moveTo(0, rootChord * 0.5)
  s.lineTo(span, -sweepBack + tipChord * 0.5)
  s.lineTo(span, -sweepBack - tipChord * 0.5)
  s.lineTo(0, -rootChord * 0.5)
  s.lineTo(-span, -sweepBack - tipChord * 0.5)
  s.lineTo(-span, -sweepBack + tipChord * 0.5)
  s.closePath()
  const geo = new THREE.ExtrudeGeometry(s, { depth: thickness, bevelEnabled: false })
  // +90 deg around X maps shape +Y -> +Z (forward), -Y -> -Z (swept aft)
  geo.rotateX(Math.PI / 2)
  geo.translate(0, thickness * 0.5, 0)
  return geo
}

function createTailFinGeometry() {
  const s = new THREE.Shape()
  s.moveTo(0.16, 0)
  s.lineTo(-0.36, 0)
  s.lineTo(-0.62, 0.48)
  s.lineTo(-0.26, 0.48)
  s.closePath()
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false })
  // -90 deg around Y maps shape +X -> +Z (forward), -X -> -Z (swept aft)
  geo.rotateY(-Math.PI / 2)
  geo.translate(0.02, 0, 0)
  return geo
}

/**
 * Shared detailed white-and-crimson REACT medical executive jet aligned along +Z (forward)
 * and +Y (dorsal up). Used on both the 3D Globe route arcs and the 4-Stage Trajectory Path.
 */
export default function MedicalJetMesh({
  scale = 1,
  showContrail = true,
  phaseOffset = 0,
}: {
  scale?: number
  showContrail?: boolean
  phaseOffset?: number
}) {
  const beaconRef = useRef<THREE.Mesh>(null)
  const contrailRef = useRef<THREE.Mesh>(null)

  const { mainWingGeo, tailPlaneGeo, tailFinGeo } = useMemo(
    () => ({
      mainWingGeo: createSweptWingGeometry(1.38, 0.56, 0.16, 0.52, 0.038),
      tailPlaneGeo: createSweptWingGeometry(0.54, 0.23, 0.095, 0.2, 0.026),
      tailFinGeo: createTailFinGeometry(),
    }),
    []
  )

  useLayoutEffect(() => {
    return () => {
      mainWingGeo.dispose()
      tailPlaneGeo.dispose()
      tailFinGeo.dispose()
    }
  }, [mainWingGeo, tailPlaneGeo, tailFinGeo])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (beaconRef.current) {
      const s = 0.72 + 0.55 * Math.sin(t * 7 + phaseOffset)
      beaconRef.current.scale.setScalar(s)
    }
    if (contrailRef.current) {
      const mat = contrailRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.2 + 0.1 * Math.sin(t * 5 + phaseOffset)
    }
  })

  return (
    <group scale={scale}>
      {/* White pressurized fuselage aligned along +Z */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.135, 1.85, 20]} />
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.2} metalness={0.3} clearcoat={0.8} />
      </mesh>
      {/* Aerodynamic nose dome */}
      <mesh position={[0, -0.005, 0.92]} scale={[1, 0.94, 2.4]}>
        <sphereGeometry args={[0.15, 18, 14]} />
        <meshPhysicalMaterial color="#F8F7F4" roughness={0.2} metalness={0.25} clearcoat={0.8} />
      </mesh>
      {/* Crimson fuselage cheatline */}
      {[0.149, -0.149].map((xSide) => (
        <mesh key={xSide} position={[xSide, -0.022, 0.04]}>
          <boxGeometry args={[0.012, 0.042, 1.38]} />
          <meshStandardMaterial color="#C81E1E" roughness={0.3} />
        </mesh>
      ))}
      {/* Tinted cockpit windshield */}
      <mesh position={[0, 0.085, 0.9]} rotation={[0.42, 0, 0]}>
        <boxGeometry args={[0.175, 0.052, 0.19]} />
        <meshStandardMaterial color="#111113" roughness={0.1} metalness={0.85} />
      </mesh>
      {/* Tail cone */}
      <mesh position={[0, 0.015, -1.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.135, 0.36, 16]} />
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.24} metalness={0.28} />
      </mesh>

      {/* Swept main wings + winglets */}
      <mesh position={[0, -0.042, 0.06]} geometry={mainWingGeo}>
        <meshPhysicalMaterial color="#F7F5F0" roughness={0.22} metalness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.37, 0.02, -0.46]} rotation={[-0.16, 0, -0.2]}>
        <boxGeometry args={[0.02, 0.15, 0.12]} />
        <meshStandardMaterial color="#C81E1E" roughness={0.28} />
      </mesh>
      <mesh position={[-1.37, 0.02, -0.46]} rotation={[-0.16, 0, 0.2]}>
        <boxGeometry args={[0.02, 0.15, 0.12]} />
        <meshStandardMaterial color="#C81E1E" roughness={0.28} />
      </mesh>

      {/* REACT Crimson vertical stabilizer + T-tail */}
      <mesh position={[0, 0.105, -0.75]} geometry={tailFinGeo}>
        <meshStandardMaterial color="#C81E1E" roughness={0.28} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.58, -1.2]} geometry={tailPlaneGeo}>
        <meshPhysicalMaterial color="#F7F5F0" roughness={0.22} metalness={0.35} side={THREE.DoubleSide} />
      </mesh>

      {/* Twin aft fuselage turbofan pods */}
      {[0.22, -0.22].map((xSide) => (
        <mesh key={xSide} position={[xSide, 0.038, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.068, 0.058, 0.4, 14]} />
          <meshPhysicalMaterial color="#EAE6DF" roughness={0.28} metalness={0.5} />
        </mesh>
      ))}

      {/* Glowing anti-collision nav strobe */}
      <mesh ref={beaconRef} position={[0, 0.17, -0.05]}>
        <sphereGeometry args={[0.032, 10, 10]} />
        <meshBasicMaterial color="#FF3B3B" />
      </mesh>

      {/* Subtle atmospheric contrail wake cone (-Z aft) */}
      {showContrail && (
        <mesh ref={contrailRef} position={[0, 0.02, -1.95]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.085, 1.45, 12, 1, true]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.24} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}
