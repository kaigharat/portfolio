import { Float, Text } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function WorldMarker({ position, title, subtitle, color, kind }: { position: [number, number, number]; title: string; subtitle: string; color: string; kind: 'systems' | 'games' | 'xr' }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * .2 + position[2]) * .08
      group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * .45 + position[2]) * .08
    }
  })
  return (
    <group ref={group} position={position}>
      <Float speed={.7} rotationIntensity={.04} floatIntensity={.12}>
        {kind === 'systems' && <>
          <mesh><icosahedronGeometry args={[1.15, 2]} /><meshStandardMaterial color={color} wireframe metalness={.8} roughness={.2} emissive={color} emissiveIntensity={.45} /></mesh>
          <mesh><icosahedronGeometry args={[.72, 1]} /><meshStandardMaterial color="#e8c9c2" metalness={.9} roughness={.14} emissive={color} emissiveIntensity={.3} /></mesh>
          {[0, 1, 2].map(i => <mesh key={i} rotation={[i * .7, i * .8, i * .35]}><torusGeometry args={[1.55 + i * .18, .012, 8, 96]} /><meshBasicMaterial color={color} transparent opacity={.75} /></mesh>)}
        </>}
        {kind === 'games' && <>
          <mesh rotation={[.4, .3, .2]}><dodecahedronGeometry args={[1.1, 0]} /><meshStandardMaterial color={color} metalness={.75} roughness={.2} wireframe /></mesh>
          {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[Math.cos(i * Math.PI / 4) * 1.55, Math.sin(i * Math.PI / 4) * 1.55, Math.sin(i * 1.8) * .3]}><boxGeometry args={[.32, .32, .32]} /><meshStandardMaterial color={i % 2 ? '#f0a0aa' : color} metalness={.8} roughness={.2} emissive={color} emissiveIntensity={.35} /></mesh>)}
        </>}
        {kind === 'xr' && <>
          <mesh rotation={[Math.PI / 2, .2, .3]}><torusKnotGeometry args={[.9, .24, 160, 18, 2, 5]} /><meshStandardMaterial color={color} metalness={.8} roughness={.16} emissive={color} emissiveIntensity={.55} /></mesh>
          <mesh rotation={[.3, .4, 0]}><torusGeometry args={[1.7, .018, 8, 96]} /><meshBasicMaterial color="#f3c3ca" /></mesh>
          <mesh rotation={[.9, .1, .4]}><torusGeometry args={[2, .012, 8, 96]} /><meshBasicMaterial color={color} /></mesh>
        </>}
      </Float>
      <Text position={[0, -2.2, .1]} fontSize={.22} color="#fff1f1" anchorX="center" letterSpacing={.16}>{title}</Text>
      <Text position={[0, -2.52, .1]} fontSize={.085} color="#c79da6" anchorX="center" letterSpacing={.12}>{subtitle}</Text>
      <pointLight color={color} intensity={2.1} distance={8} />
    </group>
  )
}

export function ScrollLandmarks() {
  return <>
    <WorldMarker position={[4.1, 2.9, -10.5]} title="SYSTEMS" subtitle="INTELLIGENCE / ENGINEERING" color="#c94b62" kind="systems" />
    <WorldMarker position={[-4.1, 2.8, -23]} title="WORLDS" subtitle="GAMEPLAY / ENVIRONMENTS" color="#b66a78" kind="games" />
    <WorldMarker position={[4.1, 2.9, -35.5]} title="SPATIAL" subtitle="MIXED REALITY / XR" color="#d6a0a0" kind="xr" />
  </>
}
