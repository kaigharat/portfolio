import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import type { Project } from '../../portfolio'

interface ProjectDisplayProps {
  project: Project
  position: [number, number, number]
  index: number
  onSelect: () => void
}

export function ProjectDisplay({ project, position, index, onSelect }: ProjectDisplayProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.position.y = position[1] + Math.sin(t * .45 + index * .7) * .055
    groupRef.current.scale.setScalar(hovered ? 1.035 : 1)
  })

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(event) => { event.stopPropagation(); onSelect() }}
      onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
    >
      <Float speed={.65} rotationIntensity={.025} floatIntensity={.07}>
        <mesh position={[0, 0, -.09]} castShadow>
          <boxGeometry args={[2.85, 1.82, .2]} />
          <meshStandardMaterial color="#1b1015" metalness={.78} roughness={.24} />
        </mesh>
        <mesh position={[0, 0, .025]}>
          <planeGeometry args={[2.72, 1.69]} />
          <meshStandardMaterial color={hovered ? '#32151e' : '#160d11'} emissive="#5a1727" emissiveIntensity={hovered ? .42 : .16} roughness={.3} />
        </mesh>
        <mesh position={[0, 0, .045]}>
          <planeGeometry args={[2.62, 1.59]} />
          <meshBasicMaterial color="#10090d" />
        </mesh>
        <mesh position={[0, .72, .06]}>
          <planeGeometry args={[2.62, .018]} />
          <meshBasicMaterial color={hovered ? '#ff8290' : '#9e3045'} />
        </mesh>
        <Text position={[-1.12, .43, .07]} fontSize={.075} color="#d76b79" anchorX="left" anchorY="middle" letterSpacing={.12}>
          PROJECT / {String(index + 1).padStart(2, '0')}
        </Text>
        <Text position={[0, .12, .07]} fontSize={.145} color="#f7f2f0" anchorX="center" anchorY="middle" maxWidth={2.35}>
          {project.name}
        </Text>
        <Text position={[0, -.2, .07]} fontSize={.062} color="#c4b2b4" anchorX="center" anchorY="middle" maxWidth={2.3} textAlign="center">
          {project.summary.slice(0, 88)}
        </Text>
        <Text position={[0, -.55, .07]} fontSize={.047} color="#e18a92" anchorX="center" anchorY="middle" maxWidth={2.35}>
          {project.stack.slice(0, 3).join('  /  ')}
        </Text>
        <Text position={[0, -.75, .07]} fontSize={.052} color={hovered ? '#ffffff' : '#d64a5b'} anchorX="center" anchorY="middle" letterSpacing={.12}>
          {hovered ? 'OPEN PROJECT  ↗' : 'INTERACTIVE CASE STUDY'}
        </Text>
        <mesh position={[0, -.9, -.08]}>
          <boxGeometry args={[.8, .025, .035]} />
          <meshStandardMaterial color="#d64a5b" emissive="#d64a5b" emissiveIntensity={hovered ? 1.2 : .45} />
        </mesh>
      </Float>
    </group>
  )
}
