import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Lighting() {
  const key = useRef<THREE.DirectionalLight>(null)
  const rim = useRef<THREE.PointLight>(null)
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (key.current) key.current.position.x = Math.sin(t * .12) * 5
    if (rim.current) rim.current.intensity = 1.4 + Math.sin(t * .7) * .22
  })
  return (
    <>
      <ambientLight intensity={.28} color="#f1d9d5" />
      <directionalLight ref={key} position={[5, 9, 6]} intensity={1.65} color="#ffe3dc" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-7, 5, -8]} intensity={.85} color="#a52b43" />
      <pointLight ref={rim} position={[0, 5, -2]} intensity={1.5} color="#d64a5b" distance={28} />
      <pointLight position={[-10, 2, 2]} intensity={1.1} color="#8e1d35" distance={18} />
      <pointLight position={[10, 2, -10]} intensity={.9} color="#f08a8e" distance={18} />
    </>
  )
}
