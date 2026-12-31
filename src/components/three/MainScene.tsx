import { Component, Suspense, useEffect, useState, type ErrorInfo, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { SceneProvider, useScene } from './SceneContext'
import { Lighting } from './Lighting'
import { Environment } from './Environment'
import { CameraRig } from './CameraRig'
import { IntroSection } from './IntroSection'
import { ProjectDisplay } from './ProjectDisplay'
import { SectionNavigation } from './SectionNavigation'
import { ScrollLandmarks } from './ScrollLandmarks'
import { WorldMotion } from './WorldMotion'
import { projects } from '../../portfolio'

function ScrollSceneSync() {
  const { setSection } = useScene()
  useEffect(() => {
    const sections = [
      ['contact-world', 'contact'], ['profile-world', 'about'],
      ['xr-world', 'xr'], ['game-world', 'games'], ['software-world', 'software'],
    ] as const
    let frame = 0
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.58
        const active = sections.find(([id]) => {
          const el = document.getElementById(id)
          if (!el) return false
          const rect = el.getBoundingClientRect()
          return rect.top <= marker && rect.bottom > marker
        })
        setSection(active?.[1] ?? 'intro')
      })
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', sync); window.removeEventListener('resize', sync) }
  }, [setSection])
  return null
}

function SceneContent({ onPerformanceDecline }: { onPerformanceDecline: () => void }) {
  const { currentSection } = useScene()
  const softwareProjects = projects.filter((project) => project.group === 'software')
  const gameProjects = projects.filter((project) => project.group === 'games')
  const xrProjects = projects.filter((project) => project.group === 'xr')

  return (
    <>
      <Lighting />
      <Environment />
      <WorldMotion />
      <ScrollLandmarks />
      <CameraRig />
      <SectionNavigation />
      {!['software', 'games', 'xr'].includes(currentSection) && <IntroSection />}
      {currentSection === 'software' && softwareProjects.map((project, index) => (
        <ProjectDisplay key={project.id} project={project} position={[-4.8 + index * 3.2, 1.5, 0]} index={index} onSelect={() => { window.location.href = `${import.meta.env.BASE_URL}software/${project.id}` }} />
      ))}
      {currentSection === 'games' && gameProjects.map((project, index) => (
        <ProjectDisplay key={project.id} project={project} position={[-7.5 + index * 3, 1.5, -12]} index={index} onSelect={() => { window.location.href = `${import.meta.env.BASE_URL}game-development/${project.id}` }} />
      ))}
      {currentSection === 'xr' && xrProjects.map((project, index) => (
        <ProjectDisplay key={project.id} project={project} position={[-3.2 + index * 3.2, 1.5, -24]} index={index} onSelect={() => { window.location.href = `${import.meta.env.BASE_URL}ar-vr/${project.id}` }} />
      ))}
      <PerformanceMonitor onDecline={onPerformanceDecline} />
    </>
  )
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[portfolio:3d-scene]', error, info.componentStack)
  }

  render() {
    if (this.state.failed) {
      return <div aria-hidden="true" className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(128,56,91,.24),transparent_42%),radial-gradient(ellipse_at_18%_78%,rgba(67,83,143,.18),transparent_48%),linear-gradient(145deg,#080a12,#100b13_55%,#080a12)]" />
    }
    return this.props.children
  }
}

export function MainScene({ initialSection = 'intro' }: { initialSection?: 'intro' | 'software' | 'games' | 'xr' | 'about' | 'contact' }) {
  const [dpr, setDpr] = useState(1.15)

  return (
    <SceneErrorBoundary>
      <div className="fixed inset-0 z-[1]" aria-hidden="true">
        <SceneProvider initialSection={initialSection}>
          <Canvas
            camera={{ position: [0, 1.6, 8], fov: 48 }}
            dpr={dpr}
            gl={{ antialias: dpr > 1, alpha: false, powerPreference: 'default' }}
            performance={{ min: .5, max: 1, debounce: 250 }}
            fallback={<div className="fixed inset-0 bg-[#080a12]" />}
            style={{ background: '#080708' }}
          >
            <Suspense fallback={null}>
              <ScrollSceneSync />
              <SceneContent onPerformanceDecline={() => setDpr(.85)} />
            </Suspense>
          </Canvas>
        </SceneProvider>
      </div>
    </SceneErrorBoundary>
  )
}
