import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function LightArch({ position, color, rotation = [0, 0, 0] as [number, number, number], scale = 1 }: { position: [number, number, number]; color: string; rotation?: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => { if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * .18 + position[0]) * .035 })
  return <group ref={ref} position={position} rotation={rotation} scale={scale}>
    {[0, 1, 2].map(i => <mesh key={i} position={[0, 0, -i * .12]}>
      <torusGeometry args={[2.2 - i * .16, .018, 8, 112]} />
      <meshBasicMaterial color={color} transparent opacity={.38 - i * .08} />
    </mesh>)}
    <pointLight color={color} intensity={1.1} distance={7} />
  </group>
}

export function Environment() {
  const particles = useRef<THREE.Points>(null)
  const count = 360
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 46
      positions[i * 3 + 1] = Math.random() * 13 + .2
      positions[i * 3 + 2] = (Math.random() - .5) * 46
      const violet = Math.random() > .58
      colors[i * 3] = violet ? .48 : .9
      colors[i * 3 + 1] = violet ? .42 : .3
      colors[i * 3 + 2] = violet ? 1 : .52
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3)).setAttribute('color', new THREE.BufferAttribute(colors, 3))
  }, [])

  useFrame((state) => {
    if (!particles.current) return
    particles.current.rotation.y = Math.sin(state.clock.elapsedTime * .025) * .035
    particles.current.position.y = Math.sin(state.clock.elapsedTime * .12) * .12
  })

  return <>
    <color attach="background" args={['#080a12']} />
    <fog attach="fog" args={['#080a12', 18, 58]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.08, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#10111c" metalness={.58} roughness={.38} />
    </mesh>
    <gridHelper args={[100, 70, '#43334f', '#1c1b2a']} position={[0, -.055, 0]} />
    <LightArch position={[-11, 3.2, -5]} color="#c94b62" rotation={[0, .35, 0]} scale={.72} />
    <LightArch position={[11, 3.2, -9]} color="#d87882" rotation={[0, -.35, 0]} scale={.72} />
    <LightArch position={[0, 4.5, -25]} color="#d6a0a0" scale={.9} />
    <points ref={particles} geometry={geometry}>
      <pointsMaterial size={.045} vertexColors transparent opacity={.72} sizeAttenuation />
    </points>
    <ambientLight intensity={.52} />
  </>
}
