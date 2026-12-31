import { createContext, useContext, useState, useRef, useEffect, type ReactNode } from 'react'
import gsap from 'gsap'

type SceneSection = 'intro' | 'software' | 'games' | 'xr' | 'about' | 'contact'

interface SceneContextType {
  currentSection: SceneSection
  scrollProgress: number
  isTransitioning: boolean
  targetCameraPos: [number, number, number]
  setSection: (section: SceneSection) => void
  setScrollProgress: (progress: number) => void
  cameraRef: React.RefObject<gsap.core.Timeline | null>
}

const SceneContext = createContext<SceneContextType | null>(null)
const sectionPositions: Record<SceneSection, [number, number, number]> = {
  intro: [0, 1.6, 8],
  software: [-12, 1.6, 8],
  games: [0, 1.6, -4],
  xr: [12, 1.6, 8],
  about: [0, 1.6, 8],
  contact: [0, 1.6, 8],
}

export function SceneProvider({ children, initialSection = 'intro' }: { children: ReactNode; initialSection?: SceneSection }) {
  const [currentSection, setCurrentSection] = useState<SceneSection>(initialSection)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [targetCameraPos, setTargetCameraPos] = useState<[number, number, number]>(sectionPositions[initialSection])
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (transitionTimer.current) clearTimeout(transitionTimer.current)
  }, [])

  const setSection = (section: SceneSection) => {
    if (section === currentSection) return
    if (transitionTimer.current) clearTimeout(transitionTimer.current)
    setIsTransitioning(true)
    setCurrentSection(section)
    setTargetCameraPos(sectionPositions[section])
    transitionTimer.current = setTimeout(() => {
      setIsTransitioning(false)
      transitionTimer.current = null
    }, 1500)
  }

  return (
    <SceneContext.Provider value={{
      currentSection,
      scrollProgress,
      isTransitioning,
      targetCameraPos,
      setSection,
      setScrollProgress,
      cameraRef: useRef<gsap.core.Timeline | null>(null),
    }}>
      {children}
    </SceneContext.Provider>
  )
}

export function useScene() {
  const context = useContext(SceneContext)
  if (!context) throw new Error('useScene must be used within SceneProvider')
  return context
}
