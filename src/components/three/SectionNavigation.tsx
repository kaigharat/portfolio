import { Text } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { useScene } from './SceneContext'

const sections = [
  { id: 'intro', label: 'HOME', width: 1.02 },
  { id: 'software', label: 'SOFTWARE', width: 1.22 },
  { id: 'games', label: 'GAMES', width: 1.02 },
  { id: 'xr', label: 'XR / AR', width: 1.02 },
] as const

export function SectionNavigation() {
  const { setSection, currentSection } = useScene()
  const camera = useThree(state => state.camera)
  const panel = useRef<THREE.Group>(null)

  useFrame(() => {
    if (!panel.current) return
    const direction = new THREE.Vector3()
    camera.getWorldDirection(direction)
    panel.current.position.copy(camera.position).add(direction.multiplyScalar(4.2))
    panel.current.position.y -= 1.62
    panel.current.quaternion.copy(camera.quaternion)
  })

  return (
    <group ref={panel}>
      {sections.map((section, index) => {
        const active = currentSection === section.id
        return (
          <group key={section.id} position={[(index - 1.5) * 1.42, 0, 0]}
            onClick={(event) => { event.stopPropagation(); setSection(section.id) }}
            onPointerOver={() => { document.body.style.cursor = 'pointer' }}
            onPointerOut={() => { document.body.style.cursor = 'auto' }}>
            <mesh position={[0, 0, -.035]}>
              <boxGeometry args={[section.width, .36, .09]} />
              <meshStandardMaterial color={active ? '#6d1c31' : '#160d12'} metalness={.82} roughness={.2} emissive={active ? '#bd344e' : '#260d17'} emissiveIntensity={active ? .8 : .22} />
            </mesh>
            <mesh position={[0, -.155, .025]}>
              <boxGeometry args={[section.width, .018, .018]} />
              <meshBasicMaterial color={active ? '#ffb5bd' : '#8b3044'} />
            </mesh>
            <Text fontSize={.078} color={active ? '#ffffff' : '#d8c4c6'} anchorX="center" anchorY="middle" letterSpacing={.045} position={[0, 0, .08]}>
              {section.label}
            </Text>
          </group>
        )
      })}
    </group>
  )
}
