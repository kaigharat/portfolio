import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import * as THREE from 'three'

function InterfacePanel({ position, rotation = [0, 0, 0] as [number, number, number], title, subtitle, accent = '#e45b75' }: { position: [number, number, number]; rotation?: [number, number, number]; title: string; subtitle: string; accent?: string }) {
  return <group position={position} rotation={rotation}>
    <mesh castShadow>
      <boxGeometry args={[2.65, 1.72, .12]} />
      <meshPhysicalMaterial color="#17151d" metalness={.55} roughness={.24} clearcoat={.8} />
    </mesh>
    <mesh position={[0, 0, .066]}>
      <planeGeometry args={[2.48, 1.55]} />
      <meshBasicMaterial color="#0b0c13" />
    </mesh>
    <mesh position={[-1.05, .57, .075]}>
      <planeGeometry args={[.26, .025]} />
      <meshBasicMaterial color={accent} />
    </mesh>
    <Text position={[-1.08, .31, .08]} fontSize={.105} color="#e9e5e8" anchorX="left" anchorY="middle">{title}</Text>
    <Text position={[-1.08, .08, .08]} fontSize={.07} color="#a9a5b0" anchorX="left" anchorY="middle">{subtitle}</Text>
    {[0, 1, 2].map(i => <mesh key={i} position={[-.67 + i * .67, -.43, .08]}>
      <boxGeometry args={[.52, .28 + (i % 2) * .16, .012]} />
      <meshBasicMaterial color={accent} transparent opacity={.22 + i * .08} />
    </mesh>)}
  </group>
}

export function IntroSection() {
  const core = useRef<THREE.Group>(null)
  const orbitA = useRef<THREE.Group>(null)
  const orbitB = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (core.current) {
      core.current.rotation.y += delta * .16
      core.current.rotation.x = Math.sin(t * .22) * .08
    }
    if (orbitA.current) orbitA.current.rotation.z = t * .12
    if (orbitB.current) orbitB.current.rotation.x = Math.PI / 2 + Math.sin(t * .18) * .08
  })

  return <group position={[3.75, .2, -1.8]} scale={0.74}>
    <Float speed={1.1} rotationIntensity={.08} floatIntensity={.14}>
      <group ref={core} position={[0, 1.5, .15]}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.12, 2]} />
          <meshPhysicalMaterial color="#a92f50" metalness={.82} roughness={.16} clearcoat={1} emissive="#4a102b" emissiveIntensity={.55} />
        </mesh>
        <mesh scale={1.018}>
          <icosahedronGeometry args={[1.12, 2]} />
          <meshBasicMaterial color="#ff9aab" wireframe transparent opacity={.48} />
        </mesh>
        <mesh scale={1.13}>
          <icosahedronGeometry args={[1.12, 1]} />
          <meshBasicMaterial color="#ed6d8a" wireframe transparent opacity={.12} />
        </mesh>
      </group>
    </Float>
    <group ref={orbitA} position={[0, 1.5, .1]}>
      <mesh rotation={[Math.PI / 2.7, .2, 0]}><torusGeometry args={[2.05, .018, 10, 160]} /><meshBasicMaterial color="#f18ca0" /></mesh>
      <mesh rotation={[Math.PI / 2.2, -.5, .3]}><torusGeometry args={[2.42, .012, 8, 160]} /><meshBasicMaterial color="#d6a0a0" transparent opacity={.7} /></mesh>
    </group>
    <group ref={orbitB} position={[0, 1.5, .1]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.72, .009, 8, 160]} /><meshBasicMaterial color="#e8c9c2" transparent opacity={.5} /></mesh>
    </group>
    <InterfacePanel position={[-2.9, 2.55, -.65]} rotation={[0, .2, -.06]} title="SOFTWARE / AI" subtitle="Systems that solve problems" accent="#ef738b" />
    <InterfacePanel position={[2.9, 2.35, -.9]} rotation={[0, -.2, .05]} title="REALTIME / GAMES" subtitle="Worlds you can explore" accent="#d6a0a0" />
    <InterfacePanel position={[0, -.95, -1.25]} rotation={[-.12, 0, 0]} title="SPATIAL COMPUTING" subtitle="Beyond the screen" accent="#e3b6ad" />
    <pointLight position={[0, 1.5, 2.6]} color="#ed5c7d" intensity={3.2} distance={10} />
    <pointLight position={[-3.5, 2.2, -1]} color="#d6a0a0" intensity={1.8} distance={8} />
    <pointLight position={[3.5, 1.8, -1]} color="#e3b6ad" intensity={1.6} distance={8} />
  </group>
}
