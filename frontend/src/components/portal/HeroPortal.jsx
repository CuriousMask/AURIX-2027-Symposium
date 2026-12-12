import React, { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Torus, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useDimension } from '../../context/DimensionContext'

/**
 * HeroPortal
 * Full 3D portal rendered with React Three Fiber.
 * Lazy-loaded — only used on the homepage hero.
 * Falls back gracefully to CSS portal on mobile / low-power devices.
 *
 * Props:
 *   dimension — 'technical' | 'non-technical' | 'neutral'
 */

// ─── Colour palette per dimension ─────────────────────────────────────────────
const PALETTE = {
  technical:      { ring1: '#1677FF', ring2: '#20E3D2', core: '#542BCE', glow: '#1677FF' },
  'non-technical':{ ring1: '#E0399B', ring2: '#FF6B6B', core: '#9B4FD4', glow: '#E0399B' },
  neutral:        { ring1: '#542BCE', ring2: '#1677FF', core: '#20E3D2', glow: '#542BCE' },
}

// ─── Individual ring mesh ──────────────────────────────────────────────────────
function PortalRing({ radius, tube, speed, tilt, colorHex, opacity = 0.6 }) {
  const ref = useRef()
  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * speed
      ref.current.rotation.x += delta * speed * 0.3
    }
  })

  return (
    <Torus
      ref={ref}
      args={[radius, tube, 3, 80]}
      rotation={[tilt, 0, 0]}
    >
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </Torus>
  )
}

// ─── Orbiting particle cloud ───────────────────────────────────────────────────
function ParticleCloud({ count = 180, spread = 2.8, colorHex = '#1677FF' }) {
  const ref = useRef()
  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = spread * (0.6 + Math.random() * 0.4)
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count, spread])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.012}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  )
}

// ─── Core distortion sphere ────────────────────────────────────────────────────
function CoreSphere({ colorHex }) {
  const ref = useRef()
  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.15
    }
  })

  return (
    <Sphere ref={ref} args={[0.28, 64, 64]}>
      <MeshDistortMaterial
        color={color}
        distort={0.4}
        speed={1.5}
        roughness={0}
        metalness={0.8}
        transparent
        opacity={0.9}
      />
    </Sphere>
  )
}

// ─── Geometric cross-lines ──────────────────────────────────────────────────────
function AxisLines({ colorHex }) {
  const color = useMemo(() => new THREE.Color(colorHex), [colorHex])
  const ref   = useRef()

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.1
  })

  return (
    <group ref={ref}>
      {[
        [0, 2.1, 0], [0, -2.1, 0], [2.1, 0, 0], [-2.1, 0, 0],
      ].map(([x, y, z], i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([0, 0, 0, x, y, z]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.3} />
        </line>
      ))}
    </group>
  )
}

// ─── Full portal scene ──────────────────────────────────────────────────────────
function PortalScene3D({ palette }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.03
    }
  })

  return (
    <group ref={groupRef}>
      {/* Outer rings — 5 at different tilt/speed */}
      <PortalRing radius={2.0} tube={0.008} speed={0.12}  tilt={Math.PI * 0.1} colorHex={palette.ring1} opacity={0.35} />
      <PortalRing radius={1.65} tube={0.007} speed={-0.18} tilt={Math.PI * 0.25} colorHex={palette.ring2} opacity={0.45} />
      <PortalRing radius={1.35} tube={0.006} speed={0.22}  tilt={Math.PI * 0.4}  colorHex={palette.ring1} opacity={0.55} />
      <PortalRing radius={1.05} tube={0.006} speed={-0.28} tilt={Math.PI * 0.55} colorHex={palette.ring2} opacity={0.65} />
      <PortalRing radius={0.75} tube={0.005} speed={0.35}  tilt={Math.PI * 0.7}  colorHex={palette.ring1} opacity={0.75} />

      {/* Geometric axis lines */}
      <AxisLines colorHex={palette.ring2} />

      {/* Particle cloud */}
      <ParticleCloud count={200} spread={2.6} colorHex={palette.ring1} />

      {/* Core */}
      <CoreSphere colorHex={palette.core} />
    </group>
  )
}

// ─── Exported component ────────────────────────────────────────────────────────
export default function HeroPortal({ className = '' }) {
  const { dimension } = useDimension()
  const palette = PALETTE[dimension] ?? PALETTE.neutral

  // Detect reduced-motion or low-DPR → skip 3D
  const prefersReduced = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isLowPower = typeof window !== 'undefined' && window.devicePixelRatio < 1.5
    && window.innerWidth < 768

  if (prefersReduced || isLowPower) return null

  return (
    <div className={`${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <pointLight position={[3, 3, 3]}   intensity={1.5} color={palette.ring1} />
        <pointLight position={[-3, -3, -3]} intensity={1.0} color={palette.ring2} />
        <pointLight position={[0, 0, 4]}    intensity={0.5} color={palette.core} />

        <Suspense fallback={null}>
          <PortalScene3D palette={palette} />
        </Suspense>
      </Canvas>
    </div>
  )
}
