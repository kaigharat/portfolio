import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleCurrent() {
  const ref = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const count = 1900
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const lane = i % 4
      positions[i * 3] = (Math.sin(i * 127.1) * .5) * (lane === 1 ? 18 : 31)
      positions[i * 3 + 1] = (Math.sin(i * 71.7) * .5 + .5) * 14 - 2
      positions[i * 3 + 2] = -((i * .071) % 52)
      const violet = i % 5 === 0
      colors[i * 3] = violet ? .48 : .95
      colors[i * 3 + 1] = violet ? .38 : .48
      colors[i * 3 + 2] = violet ? 1 : .72
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return g
  }, [])
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * .09) * .07
    ref.current.position.z = (ref.current.position.z + delta * .34) % 9
    ref.current.position.y = Math.sin(state.clock.elapsedTime * .18) * .22
  })
  return <points ref={ref} geometry={geometry}><pointsMaterial size={.052} vertexColors transparent opacity={.82} sizeAttenuation depthWrite={false} /></points>
}

function PortalFrame({ z, color, index }: { z: number; color: string; index: number }) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = Math.sin(t * .24 + index) * .045
      group.current.position.y = Math.sin(t * .42 + index) * .12
    }
    if (ring.current) ring.current.rotation.z = t * (index % 2 ? -.12 : .12)
  })
  return <group ref={group} position={[0, 2.25, z]}>
    <mesh position={[-4.9, 0, 0]}><boxGeometry args={[.11, 4.9, .22]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} metalness={.65} roughness={.22} /></mesh>
    <mesh position={[4.9, 0, 0]}><boxGeometry args={[.11, 4.9, .22]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} metalness={.65} roughness={.22} /></mesh>
    {index > 1 && <mesh position={[0, 2.4, 0]}><boxGeometry args={[9.9, .11, .22]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} metalness={.65} roughness={.22} /></mesh>}
    <mesh position={[0, -2.4, 0]}><boxGeometry args={[9.9, .08, .22]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={.9} metalness={.65} roughness={.22} /></mesh>
    <mesh ref={ring} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[3.05, .018, 8, 144]} />
      <meshBasicMaterial color={color} transparent opacity={.68} />
    </mesh>
    <mesh position={[0, 0, -.35]}>
      <planeGeometry args={[9.7, 4.7]} />
      <meshBasicMaterial color={color} transparent opacity={.025} side={THREE.DoubleSide} />
    </mesh>
    <pointLight color={color} intensity={2.2} distance={15} />
  </group>
}

function SideArchitecture({ side, z, color, index }: { side: -1 | 1; z: number; color: string; index: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * .16 + index) * .07
      ref.current.position.y = Math.sin(state.clock.elapsedTime * .3 + index) * .18
    }
  })
  return <group ref={ref} position={[side * (6.8 + (index % 2) * .8), 0, z]}>
    <mesh position={[0, 2.1, 0]}><boxGeometry args={[1.25, 4.2, 1.1]} /><meshPhysicalMaterial color="#151522" metalness={.8} roughness={.2} clearcoat={1} /></mesh>
    <mesh position={[0, 2.1, .57]}><planeGeometry args={[.9, 3.7]} /><meshBasicMaterial color={color} transparent opacity={.22} /></mesh>
    <mesh position={[0, 4.25, 0]}><boxGeometry args={[1.5, .06, 1.35]} /><meshBasicMaterial color={color} /></mesh>
    <mesh position={[side * -.78, 1.8, 0]} rotation={[0, 0, side * .3]}>
      <torusGeometry args={[.55, .018, 8, 64]} />
      <meshBasicMaterial color={color} transparent opacity={.8} />
    </mesh>
    <pointLight position={[0, 3, 1.4]} color={color} intensity={.75} distance={6} />
  </group>
}

function EnergyCore({ position, color, shape, speed }: { position: [number, number, number]; color: string; shape: 'box' | 'octa' | 'knot'; speed: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    ref.current.rotation.set(t * .32, t * .48, t * .21)
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * .38
  })
  return <group ref={ref} position={position}>
    {shape === 'box' && <mesh><boxGeometry args={[.82, .82, .82]} /><meshPhysicalMaterial color={color} metalness={.9} roughness={.18} wireframe /></mesh>}
    {shape === 'octa' && <mesh><octahedronGeometry args={[.72, 1]} /><meshPhysicalMaterial color={color} metalness={.8} roughness={.2} emissive={color} emissiveIntensity={.35} /></mesh>}
    {shape === 'knot' && <mesh><torusKnotGeometry args={[.55, .14, 112, 14]} /><meshStandardMaterial color={color} metalness={.85} roughness={.2} emissive={color} emissiveIntensity={.25} /></mesh>}
    <pointLight color={color} intensity={1.3} distance={5} />
  </group>
}

function LightStream({ x, z, color, rotation = 0 }: { x: number; z: number; color: string; rotation?: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => { if (ref.current) ref.current.rotation.z = rotation + Math.sin(state.clock.elapsedTime * .16 + z) * .035 })
  return <group ref={ref} position={[x, 1.4, z]}>
    {[0, 1, 2, 3].map(i => <mesh key={i} position={[0, (i - 1.5) * .34, 0]} rotation={[0, 0, .08]}>
      <torusGeometry args={[3.1 + i * .48, .012, 6, 128, Math.PI * 1.25]} />
      <meshBasicMaterial color={color} transparent opacity={.35} />
    </mesh>)}
  </group>
}

function Runway() {
  const lines = Array.from({ length: 18 }, (_, i) => i)
  return <group position={[0, -.025, -15]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[10.2, 56]} />
      <meshPhysicalMaterial color="#11121c" metalness={.72} roughness={.24} clearcoat={1} />
    </mesh>
    {[-4.85, -2.7, 2.7, 4.85].map((x) => <mesh key={x} position={[x, .018, 0]}>
      <boxGeometry args={[.018, .018, 56]} />
      <meshBasicMaterial color={x % 2 ? '#9c78ff' : '#e65b82'} transparent opacity={.65} />
    </mesh>)}
    {lines.map(i => <mesh key={i} position={[0, .025, 11 - i * 3.05]}>
      <boxGeometry args={[9.8, .012, .018]} />
      <meshBasicMaterial color="#a68bd7" transparent opacity={.24} />
    </mesh>)}
  </group>
}

export function WorldMotion() {
  const portalColors = ['#c94b62', '#d87882', '#b66a78', '#d6a0a0', '#9e5267', '#c94b62']
  return <>
    <Runway />
    <ParticleCurrent />
    {[-1, 1, -1, 1, -1, 1, -1, 1].map((side, i) => (
      <SideArchitecture key={i} side={side as -1 | 1} z={3 - i * 5.8} color={portalColors[i % portalColors.length]} index={i} />
    ))}
    {portalColors.map((color, i) => <PortalFrame key={i} z={4 - i * 8.1} color={color} index={i} />)}
    <EnergyCore position={[-7.1, 1.5, -4]} color="#d6a0a0" shape="octa" speed={.55} />
    <EnergyCore position={[7.1, 3.2, -12]} color="#d87882" shape="knot" speed={.42} />
    <EnergyCore position={[-7.2, 3.8, -18]} color="#c94b62" shape="box" speed={.34} />
    <EnergyCore position={[7.2, 1.1, -27]} color="#b66a78" shape="octa" speed={.48} />
    <EnergyCore position={[-7.1, 3.1, -37]} color="#d6a0a0" shape="knot" speed={.38} />
  </>
}
