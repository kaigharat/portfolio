import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { useScene } from './SceneContext'

export function CameraRig() {
  const camera = useThree((state) => state.camera)
  const pointer = useThree((state) => state.pointer)
  const { targetCameraPos, isTransitioning } = useScene()
  const currentPos = useRef({ x: 0, y: 1.6, z: 8 })
  const lookTarget = useRef({ x: 0, y: 1.2, z: 0 })
  const positionTween = useRef<gsap.core.Tween | null>(null)
  const lookTween = useRef<gsap.core.Tween | null>(null)
  const scrollTarget = useRef(0)
  const homePath = useRef(false)

  useEffect(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const path = window.location.pathname
    homePath.current = path === '/' || path === base || path === base + '/'
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollTarget.current = Math.min(1, Math.max(0, window.scrollY / max))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    positionTween.current?.kill()
    lookTween.current?.kill()
    if (homePath.current) return
    positionTween.current = gsap.to(currentPos.current, {
      x: targetCameraPos[0], y: targetCameraPos[1], z: targetCameraPos[2],
      duration: isTransitioning ? 1.65 : .01, ease: 'power3.inOut',
      onUpdate: () => camera.position.set(currentPos.current.x, currentPos.current.y, currentPos.current.z),
    })
    lookTween.current = gsap.to(lookTarget.current, {
      x: targetCameraPos[0], y: 1.2, z: targetCameraPos[2] - 8,
      duration: isTransitioning ? 1.65 : .01, ease: 'power3.inOut',
    })
    return () => { positionTween.current?.kill(); lookTween.current?.kill() }
  }, [targetCameraPos, isTransitioning, camera])

  useFrame((_, delta) => {
    if (homePath.current) {
      const p = scrollTarget.current
      const z = 8 - p * 38
      const x = Math.sin(p * Math.PI * 2) * 2.1
      const y = 1.6 + Math.sin(p * Math.PI * 3) * .42
      const ease = 1 - Math.exp(-delta * 2.2)
      camera.position.x += (x + pointer.x * .22 - camera.position.x) * ease
      camera.position.y += (y + pointer.y * .12 - camera.position.y) * ease
      camera.position.z += (z - camera.position.z) * ease
      camera.lookAt(x * .35 + pointer.x * .12, 1.15, z - 8)
      return
    }
    if (isTransitioning) return
    const desiredX = currentPos.current.x + pointer.x * .34
    const desiredY = currentPos.current.y + pointer.y * .18
    camera.position.x += (desiredX - camera.position.x) * Math.min(1, delta * 1.8)
    camera.position.y += (desiredY - camera.position.y) * Math.min(1, delta * 1.8)
    camera.lookAt(lookTarget.current.x + pointer.x * .18, lookTarget.current.y + pointer.y * .1, lookTarget.current.z)
  })

  return null
}
