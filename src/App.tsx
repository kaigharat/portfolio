import { useEffect, useRef, useState, useCallback, type PointerEvent, type ReactNode } from 'react'
import { motion, AnimatePresence, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, CodeXml, FileText, Gamepad2, Github, GraduationCap, Image, Linkedin, Mail, Menu, Play, X, ChevronDown } from 'lucide-react'
import { certifications, education, email, github, linkedin, projects, type Project } from './portfolio'
import { MainScene } from './components/three/MainScene'

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
const sitePath = (path: string) => `${basePath}${path === '/' ? '/' : path}`
const nav = [['home', 'Home', sitePath('/')], ['software', 'Software', sitePath('/software')], ['games', 'Game Development', sitePath('/game-development')], ['xr', 'AR/VR', sitePath('/ar-vr')], ['about', 'About', sitePath('/about')], ['contact', 'Contact', sitePath('/contact')]] as const
const pageUrl = (id: string) => nav.find(([key]) => key === id)?.[2] ?? sitePath('/')
const projectUrl = (project: Project, area: string) => `${pageUrl(area)}/${project.id}`
const shell = 'mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12'
const mono = 'font-mono text-xs font-medium tracking-[.2em] uppercase'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-action px-6 text-sm font-semibold text-action-text transition-all hover:bg-action-hover hover:scale-[1.02]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-line bg-transparent px-6 text-sm font-medium text-paper transition-all hover:border-signal hover:bg-tint'
const panel = 'rounded-xl border border-line bg-panel'
const social = [{ name: 'GitHub', href: github, icon: Github }, { name: 'LinkedIn', href: linkedin, icon: Linkedin }]
const tracks = [
  { id: 'software', number: '01', title: 'Software Engineering', detail: 'Building intelligent applications, scalable systems and AI-powered solutions.', tag: 'FULL-STACK / AI & ML', icon: CodeXml },
  { id: 'games', number: '02', title: 'Game Development', detail: 'Creating interactive worlds, gameplay systems and immersive experiences.', tag: 'UNITY / UNREAL / XR', icon: Gamepad2 },
] as const

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return <header className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'border-b border-line bg-ink/90 backdrop-blur-xl' : 'bg-transparent'}`} onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); menu.current?.focus() }
  }}>
    <div className={`${shell} flex min-h-[80px] items-center justify-between gap-2 sm:gap-4`}>
      <a href={pageUrl("home")} aria-label="Kaivalya Gharat, home" className="inline-flex min-h-11 shrink-0 items-center gap-3 font-display text-base font-medium tracking-tight text-paper">
        <span className="grid size-10 place-items-center rounded-lg border border-line bg-tint text-sm font-semibold text-signal">KG</span>
        <span className="hidden min-[400px]:inline text-sm tracking-wide">KAIVALYA GHARAT</span>
      </a>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
        {nav.slice(0, -1).map(([id, name, href]) => <a key={id} className={`relative inline-flex min-h-11 items-center px-3 text-sm font-medium tracking-wide transition-colors hover:text-paper ${active === id ? 'text-paper' : 'text-muted'}`} aria-current={active === id ? 'page' : undefined} href={href}>{name}{active === id && <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-3 right-3 h-px bg-signal" />}</a>)}
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <a className="hidden min-h-10 items-center gap-2 rounded-lg border border-line bg-transparent px-4 text-sm font-medium text-paper hover:border-signal transition-colors lg:inline-flex" href={pageUrl("contact")} aria-current={active === 'contact' ? 'page' : undefined}>Contact <ArrowUpRight size={14} /></a>
        <button ref={menu} className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line lg:hidden" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={`${shell} overflow-hidden border-t border-line bg-ink/95 backdrop-blur-xl`}>
        {nav.map(([id, name, href]) => <a key={id} className={`flex min-h-12 items-center px-3 text-sm transition-colors ${active === id ? 'text-signal' : 'text-muted'}`} href={href} aria-current={active === id ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </motion.nav>}
    </AnimatePresence>
  </header>
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .8, delay, ease: [0.25, 0.4, 0.25, 1] }}>{children}</motion.div>
}

function CinematicHero() {
  const [phase, setPhase] = useState(0)
  const reduced = useReducedMotion()
  const portraitTiltX = useSpring(0, { stiffness: 150, damping: 22, mass: 0.7 })
  const portraitTiltY = useSpring(0, { stiffness: 150, damping: 22, mass: 0.7 })

  const handlePortraitMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    portraitTiltX.set(-y * 9)
    portraitTiltY.set(x * 13)
  }

  const resetPortraitTilt = () => {
    portraitTiltX.set(0)
    portraitTiltY.set(0)
  }

  useEffect(() => {
    if (reduced) { setPhase(4); return }
    const timers = [
      setTimeout(() => setPhase(1), 350),
      setTimeout(() => setPhase(2), 950),
      setTimeout(() => setPhase(3), 1550),
      setTimeout(() => setPhase(4), 2200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [reduced])

  return <section id="home" className="relative isolate min-h-screen overflow-hidden">
    <div className={`${shell} relative z-10 flex min-h-screen items-center pointer-events-none`}>
      <div className="pointer-events-none absolute inset-0 hero-gradient opacity-30" />
      <div className="relative isolate w-full max-w-[620px] py-32 pointer-events-auto">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 rounded-[2rem] bg-gradient-to-r from-[#080708]/95 via-[#080708]/82 to-[#080708]/12 blur-2xl" />
        <motion.div initial={{ opacity: 0, x: -24 }} animate={phase >= 1 ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1 }} className={`${mono} mb-8 flex items-center gap-3 text-signal`}>
          <span className="h-px w-12 bg-signal" /> INTERACTIVE 3D PORTFOLIO <span className="text-muted">/ 2026</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, filter: 'blur(24px)', y: 36 }} animate={phase >= 1 ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}} transition={{ duration: 1.25, ease: [0.25, 0.4, 0.25, 1] }} className="font-display text-[clamp(3.6rem,8vw,7.25rem)] font-bold leading-[.86] tracking-[-.075em] text-paper [text-shadow:0_4px_34px_rgba(0,0,0,.82)]">
          <span className="block">KAIVALYA</span>
          <span className="block bg-gradient-to-r from-signal via-ice to-signal bg-clip-text text-transparent">GHARAT<span className="text-signal">.</span></span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={phase >= 2 ? { opacity: 1, y: 0 } : {}} transition={{ duration: .8 }} className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
          {['SOFTWARE ENGINEERING', 'GAME DEVELOPMENT', 'AR / VR'].map(role => <span key={role} className={`${mono} text-[#e7dfe2] [text-shadow:0_2px_12px_rgba(0,0,0,.9)]`}>{role}</span>)}
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={phase >= 3 ? { opacity: 1, y: 0 } : {}} transition={{ duration: .8 }} className="mt-7 max-w-lg font-display text-[clamp(1.35rem,2.7vw,2.05rem)] font-medium leading-tight text-paper [text-shadow:0_2px_18px_rgba(0,0,0,.5)]">
          Building worlds.<br />Engineering experiences.
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={phase >= 4 ? { opacity: 1, y: 0 } : {}} transition={{ duration: .8 }} className="mt-5 max-w-lg text-base leading-relaxed text-[#e4dadd] [text-shadow:0_2px_14px_rgba(0,0,0,.95)]">
          I create intelligent software, interactive gameplay and immersive spatial experiences—where engineering meets imagination.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={phase >= 4 ? { opacity: 1, y: 0 } : {}} transition={{ duration: .8, delay: .1 }} className="mt-9 flex flex-wrap gap-3">
          <a className={primary} href={pageUrl("software")}>Enter the experience <ArrowRight size={16} /></a>
          <a className={secondary} href={sitePath("/contact")}>Let's connect <ArrowUpRight size={15} /></a>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: .94 }}
        animate={phase >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: .94 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: .12 }}
        aria-label="Interactive, draggable portrait of Kaivalya"
        role="group"
        onPointerMove={handlePortraitMove}
        onPointerLeave={resetPortraitTilt}
        drag={!reduced}
        dragConstraints={{ left: -72, right: 72, top: -38, bottom: 38 }}
        dragElastic={0.12}
        dragMomentum={false}
        whileDrag={{ scale: 1.025, cursor: 'grabbing' }}
        style={{ rotateX: portraitTiltX, rotateY: portraitTiltY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
        className="pointer-events-auto absolute bottom-0 right-[-5%] z-[3] flex w-[min(72vw,320px)] aspect-[702/870] cursor-grab touch-pan-y items-end justify-center opacity-75 sm:right-[2%] sm:w-[min(54vw,420px)] sm:opacity-90 lg:right-[14%] lg:w-[min(42vw,620px)] lg:opacity-100"
      >
        <motion.div
          className="relative flex h-full w-full items-end justify-center"
          animate={reduced ? undefined : { y: [0, -10, 0], rotateZ: [0, .35, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
        <div aria-hidden="true" className="absolute bottom-[5%] left-1/2 h-[72%] w-[94%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(232,91,125,.42),rgba(142,29,53,.2)_48%,transparent_74%)] blur-3xl" style={{ transform: 'translateZ(-28px)' }} />
        <div aria-hidden="true" className="absolute bottom-[1.5%] left-1/2 z-[1] h-[5.5%] w-[118%] -translate-x-1/2 rounded-[50%] border border-[#f6a1ac]/80 bg-[linear-gradient(180deg,rgba(244,117,143,.42),rgba(26,9,18,.94))] shadow-[0_0_22px_rgba(239,93,127,.5),0_18px_48px_rgba(0,0,0,.7)]" />
        <div aria-hidden="true" className="absolute bottom-[0.2%] left-1/2 z-0 h-[3.2%] w-[138%] -translate-x-1/2 rounded-[50%] border border-[#d87b91]/65 bg-[#100a12]/90 shadow-[0_8px_24px_rgba(0,0,0,.8)]" />
        <img
          src={sitePath('/images/profile/profile.jpg')} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = sitePath('/pic.jpg') }}
          alt="Kaivalya Gharat in a blue suit"
          className="relative z-[2] h-full w-full object-contain"
          style={{
            clipPath: 'polygon(62.25% 19.43%, 55.84% 19.43%, 51.14% 21.26%, 49.57% 22.64%, 49.57% 23.56%, 50.85% 24.83%, 50.14% 27.24%, 50.57% 28.39%, 49.43% 30.11%, 49.72% 32.99%, 51.14% 35.98%, 53.28% 37.47%, 53.13% 38.74%, 50.85% 39.20%, 49.72% 37.93%, 48.15% 37.93%, 46.87% 40.11%, 39.46% 41.61%, 37.75% 43.91%, 37.75% 45.63%, 32.76% 56.09%, 31.77% 60.34%, 30.34% 62.07%, 30.48% 66.67%, 32.19% 68.51%, 33.05% 71.26%, 33.90% 71.61%, 38.46% 78.39%, 36.47% 88.28%, 37.18% 92.07%, 34.90% 99.89%, 73.36% 99.89%, 74.22% 94.25%, 74.93% 93.33%, 76.78% 92.64%, 77.07% 88.28%, 76.21% 76.21%, 84.19% 72.41%, 86.61% 70.69%, 87.18% 69.43%, 86.18% 56.67%, 81.34% 43.10%, 80.34% 42.30%, 71.79% 40.23%, 64.81% 37.47%, 65.95% 32.76%, 68.09% 30.46%, 68.52% 24.60%, 68.09% 23.10%, 66.52% 21.38%)',
            filter: 'drop-shadow(0 20px 28px rgba(0,0,0,.56)) drop-shadow(0 0 26px rgba(236,91,127,.28))',
            transform: 'translateZ(24px)',
          }}
        />
        <div aria-hidden="true" className="absolute left-[-17%] top-[43%] z-[4] h-[19%] w-[134%] rotate-[-12deg] rounded-[50%] border-[3px] border-[#f08b9f]/85 shadow-[0_0_14px_rgba(244,113,145,.8),inset_0_0_10px_rgba(244,113,145,.35)]" />
        <div aria-hidden="true" className="absolute left-[-13%] top-[49%] z-[4] h-[14%] w-[126%] rotate-[10deg] rounded-[50%] border-2 border-[#f6b2bd]/55 shadow-[0_0_12px_rgba(244,113,145,.45)]" />
        <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[7%] z-[5] h-px bg-gradient-to-r from-transparent via-[#ffd0d5] to-transparent opacity-80" />
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: phase >= 4 ? 1 : 0 }} transition={{ duration: 1 }} className={`${mono} absolute bottom-10 right-8 hidden text-right text-muted lg:block`}>
        <span className="block text-signal">MOVE TO EXPLORE</span>
        <span className="mt-1 block tracking-normal">Choose a 3D portal to enter a world</span>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: phase >= 4 ? 1 : 0 }} className="absolute bottom-9 left-1/2 -translate-x-1/2 lg:hidden">
        <ChevronDown className="text-muted" size={22} />
      </motion.div>
    </div>
  </section>
}


function ScrollPortfolio() {
  const software = projects.filter(project => project.group === 'software')
  const games = projects.filter(project => project.group === 'games')
  const xr = projects.filter(project => project.group === 'xr')
  const chapters = [
    { id: 'software-world', number: '01', label: 'SYSTEMS / SOFTWARE', title: 'I build systems\nthat think.', copy: 'AI-powered applications, backend architecture and data products built to solve real problems.', items: software, area: 'software' },
    { id: 'game-world', number: '02', label: 'WORLDS / GAMEPLAY', title: 'I build worlds\nyou can enter.', copy: 'Gameplay systems, interactive environments and real-time experiences shaped through code and craft.', items: games, area: 'games' },
    { id: 'xr-world', number: '03', label: 'SPATIAL / XR', title: 'I build beyond\nthe screen.', copy: 'Mixed reality prototypes that connect physical space with responsive digital interaction.', items: xr, area: 'xr' },
  ]

  return <div className="relative">
    <div className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-transparent via-[#080708]/5 to-[#080708]/35" />
    {chapters.map((chapter, chapterIndex) => <section id={chapter.id} key={chapter.id} className="relative z-[2] flex min-h-screen items-center overflow-hidden border-t border-white/10 py-28 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#24121b]/30 via-[#100b12]/22 to-[#080708]/12" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#080708]/72 via-[#080708]/34 to-transparent xl:w-[68%]" />
      <div className="pointer-events-none absolute inset-0 opacity-[.11] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
      <div className={shell + " relative z-10"}>
        <div className="grid gap-10 xl:grid-cols-[.72fr_1.28fr] xl:items-center">
          <div>
            <p className={mono + " text-signal"}>{chapter.number} — {chapter.label}</p>
            <h2 className="mt-7 whitespace-pre-line font-display text-[clamp(3.2rem,7vw,7rem)] font-semibold leading-[.86] tracking-[-.075em] text-paper">{chapter.title}</h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">{chapter.copy}</p>
            <div className="mt-8 flex items-center gap-3 text-xs font-mono tracking-[.18em] text-muted"><span className="h-px w-10 bg-signal" /> VERTICAL JOURNEY / HORIZONTAL WORK</div>
            <p className="mt-3 text-xs text-muted">Swipe, trackpad or drag the project row sideways.</p>
          </div>
          <div className="relative min-w-0">
            <div className="mb-4 flex items-center justify-between gap-4"><span className={mono + " text-muted"}>SELECTED WORK / {String(chapter.items.length).padStart(2, '0')}</span><span className="shrink-0 text-xs text-muted">Explore sideways <span aria-hidden="true">→</span></span></div>
            <div aria-label={chapter.label + " projects; scroll horizontally"} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 pr-2 [scrollbar-width:thin] [scrollbar-color:#a94b63_transparent]">
              {chapter.items.map((project, i) => <a key={project.id} href={projectUrl(project, chapter.area)} className="group relative flex min-h-[330px] w-[min(78vw,390px)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#100b10]/68 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#ef7e91]/70 hover:bg-[#21131a]/95 sm:min-h-[370px] sm:p-7">
                <div className="absolute -right-16 -top-16 size-48 rounded-full border border-white/[.06] transition-transform duration-700 group-hover:scale-125" />
                <div className="relative">
                  <div className="flex items-center justify-between"><p className={mono + " text-signal"}>{project.type}</p><span className="text-xs font-mono text-muted">{String(i + 1).padStart(2, '0')} / {String(chapter.items.length).padStart(2, '0')}</span></div>
                  <h3 className="mt-7 font-display text-3xl font-medium leading-tight tracking-tight text-paper sm:text-4xl">{project.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>
                </div>
                <div className="relative mt-8">
                  <div className="flex flex-wrap gap-2">{project.stack.slice(0, 4).map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-muted">{tag}</span>)}</div>
                  <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4"><div className="flex flex-wrap gap-4">{(project.metrics ?? []).slice(0, 2).map(([value, label]) => <div key={label}><span className="font-display text-xl text-paper">{value}</span><span className="ml-2 text-xs text-muted">{label}</span></div>)}</div><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 text-paper transition-all group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal"><ArrowUpRight size={18} /></span></div>
                </div>
              </a>)}
            </div>
          </div>
        </div>
      </div>
    </section>)}

    <section id="profile-world" className="relative z-[2] flex min-h-screen items-center overflow-hidden border-t border-white/10 py-28 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#20101a]/55 via-[#100b12]/42 to-transparent" />
      <div className={shell + " relative z-10"}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div><p className={mono + " text-signal"}>04 — THE BUILDER</p><h2 className="mt-7 whitespace-pre-line font-display text-[clamp(3.2rem,7vw,7rem)] font-semibold leading-[.88] tracking-[-.075em] text-paper">Curiosity is{"\n"}my engine.</h2><p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">I’m Kaivalya Gharat, an Information Technology engineering student who moves between software, AI, game development and spatial computing. I enjoy taking complex ideas from a blank canvas to something people can use and experience.</p><a href={pageUrl('about')} className={primary + " mt-9"}>More about me <ArrowUpRight size={16}/></a></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/[.035] p-6"><p className={mono + " text-signal"}>EDUCATION</p><p className="mt-5 font-display text-4xl text-paper">9.46</p><p className="mt-1 text-sm text-muted">CGPA / 10</p></div>
            <div className="rounded-xl border border-white/15 bg-white/[.035] p-6"><p className={mono + " text-signal"}>DEGREE</p><p className="mt-5 font-display text-2xl text-paper">B.E. IT</p><p className="mt-1 text-sm text-muted">2023–2027</p></div>
            <div className="col-span-2 rounded-xl border border-white/15 bg-white/[.035] p-6"><p className={mono + " text-signal"}>EXPERIENCE</p><p className="mt-4 font-display text-2xl text-paper">Silo Entertainment</p><p className="mt-1 text-sm text-muted">Environment Artist Intern · Unreal Engine 5</p></div>
            <div className="col-span-2 rounded-xl border border-white/15 bg-white/[.035] p-6"><p className={mono + " text-signal"}>ALSO BUILT WITH</p><p className="mt-4 text-sm leading-7 text-muted">Python · TypeScript · React · FastAPI · Unity · Unreal Engine 5 · Blender · PyTorch · PostgreSQL</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact-world" className="relative z-[2] flex min-h-screen items-center overflow-hidden border-t border-white/10 py-28 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#160d16]/58 via-[#080708]/52 to-transparent" />
      <div className={shell + " relative z-10"}>
        <div className="max-w-4xl"><p className={mono + " text-signal"}>05 — OPEN CHANNEL</p><h2 className="mt-7 whitespace-pre-line font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[.85] tracking-[-.08em] text-paper">Have a good{"\n"}problem?</h2><p className="mt-7 max-w-xl text-lg text-muted">I’m looking for opportunities to build, learn and contribute. Let’s make something meaningful.</p><div className="mt-10 flex flex-wrap items-center gap-5"><a href={"mailto:" + email} className="font-display text-xl text-paper transition-colors hover:text-signal sm:text-3xl">{email}</a><a href={github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-paper">GitHub ↗</a><a href={linkedin} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-paper">LinkedIn ↗</a><a href={pageUrl('contact')} className={primary}>Contact me <ArrowUpRight size={16}/></a></div></div>
      </div>
    </section>
  </div>
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className={`${mono} flex items-center gap-3 text-signal`}><span className="h-px w-8 shrink-0 bg-signal" aria-hidden="true" />{children}</p>
}

function Section({ id, label, title, intro, children }: { id: string; label: string; title: string; intro?: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
    <div className={`${shell} py-20 sm:py-28 lg:py-36`}>
      <Reveal><div className="mb-12 sm:mb-16">
        <Kicker>{label}</Kicker>
        <h1 id={`${id}-heading`} className="mt-4 max-w-5xl font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] font-medium tracking-tight text-paper">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-balance">{intro}</p>}
      </div></Reveal>
      {children}
    </div>
  </section>
}

function Tags({ items }: { items: string[] }) {
  return <ul aria-label="Technologies" className="flex flex-wrap gap-2">{items.map(item => <li key={item} className="rounded-md border border-line bg-transparent px-3 py-1 text-xs text-muted">{item}</li>)}</ul>
}

function ProjectCard({ project, index, area, cinematic = false }: { project: Project; index: number; area: string; cinematic?: boolean }) {
  const Icon = project.group === 'software' ? CodeXml : project.group === 'xr' ? Box : Gamepad2
  return <Reveal delay={index * 0.1}><article className={`${panel} group flex min-w-0 flex-col overflow-hidden hover:border-signal transition-all duration-500`}>
    <div className={`relative isolate flex flex-col justify-between overflow-hidden border-b border-line bg-art ${cinematic ? 'min-h-[240px] sm:min-h-[280px]' : 'min-h-[200px] sm:min-h-[220px]'}`}>
      <img src={sitePath(`/images/projects/${project.id}/cover.jpg`)} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = sitePath(`/images/projects/${project.id}/cover-placeholder.svg`) }} alt={project.name + ' project cover'} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/35" />
      <div className="relative flex items-center justify-between gap-2 p-6">
        <span className={`${mono} text-signal`}>PROJECT / {String(index + 1).padStart(2, '0')}</span>
        <Icon size={20} className="text-signal" />
      </div>
      {!project.screenshots?.length && <div className="relative m-6 mt-auto flex w-fit items-center gap-2 rounded-md border border-line bg-ink/70 px-3 py-1.5 text-xs text-muted">
        {cinematic ? <Play size={14} /> : <Image size={14} />} Media not published
      </div>}
    </div>
    <div className="flex grow flex-col p-6">
      <p className={`${mono} text-signal`}>{project.type}</p>
      <h3 className="mt-3 font-display text-2xl leading-tight font-medium tracking-tight text-paper">{project.name}</h3>
      <p className="mt-3 mb-6 grow text-base leading-relaxed text-muted">{project.summary}</p>
      <Tags items={project.stack} />
      <div className="mt-6 flex flex-wrap items-center gap-x-4 border-t border-line pt-4">
        <a className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-signal hover:text-paper transition-colors" href={projectUrl(project, area)}>View Project <ArrowUpRight size={15} /></a>
      </div>
    </div>
  </article></Reveal>
}

const problems: Record<string, [string, string, string]> = {
  scamshield: ['Help users assess suspicious messages and APKs without having to interpret multiple security signals on their own.', 'Flutter app → FastAPI → AI analysis, heuristics and external intelligence → risk score and security report.', 'Python services combine LLM analysis, OSINT and YARA signals. Docker packages the security services.'],
  skytrace: ['Make repository risk easier to understand and show what a pull request could affect.', 'Repository → static feature extraction and dependency graph → risk model → Next.js interface.', 'A Scikit-learn Random Forest evaluates static code features. The dependency graph supports pull-request blast-radius analysis.'],
  agrisense: ['Combine crop disease identification with useful, context-aware recommendations.', 'Crop imagery → ResNet50 classification → retrieval and multi-model reasoning → React interface.', 'ResNet50 produces confidence-scored predictions. RAG supplies context for recommendations generated through multi-LLM reasoning.'],
  wattwise: ['Turn high-volume household electricity readings into usable hourly forecasts.', 'Minute-level records → PySpark processing and temporal features → Spark MLlib Random Forest → React interface.', 'Distributed processing aggregates minute-level observations into hourly records for feature engineering and forecasting.'],
}

function ProjectPage({ project, area }: { project: Project; area: string }) {
  const notes = problems[project.id]
  const collectionName = nav.find(([id]) => id === area)?.[1] ?? 'Projects'
  return <Section id="project" label={project.type} title={project.name}>
    <a href={pageUrl(area)} className={`${secondary} mb-8 inline-flex`}><ArrowLeft size={16} /> Back to {collectionName}</a>
    <div className={`${panel} max-w-5xl space-y-10 p-6 sm:p-10`}>
        <Detail title="Overview">{project.summary}</Detail>
        {notes && (['Problem statement', 'Architecture', 'Technical implementation'] as const).map((title, i) => <Detail key={title} title={title}>{notes[i]}</Detail>)}
        <Detail title="Key features"><ul className="grid gap-3 sm:grid-cols-2">{project.focus.map(feature => <li key={feature} className="flex gap-3 text-base"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />{feature}</li>)}</ul></Detail>
        <Detail title="Technologies"><Tags items={project.stack} /></Detail>
        {project.contributors && <Detail title="Project team"><ul className="flex flex-wrap gap-2">{project.contributors.map(person => <li key={person} className="rounded-full border border-line bg-tint px-3 py-2 text-sm text-paper">{person}</li>)}</ul></Detail>}
        {(project.repoUrl || project.liveUrl || project.demoUrl) && <Detail title="Project links"><div className="flex flex-wrap gap-3">{project.liveUrl && <a className={primary} href={project.liveUrl} target="_blank" rel="noreferrer">Live website <ArrowUpRight size={15}/></a>}{project.demoUrl && <a className={secondary} href={project.demoUrl} target="_blank" rel="noreferrer">Watch demo <Play size={14}/></a>}{project.repoUrl && <a className={secondary} href={project.repoUrl} target="_blank" rel="noreferrer">Source code <Github size={15}/></a>}</div></Detail>}
        {project.metrics && <Detail title="Documented results"><dl className="grid gap-3 sm:grid-cols-2">{project.metrics.map(([value, label]) => <div className="rounded-lg border border-line bg-tint p-4" key={label}><dt className="text-sm text-muted">{label}</dt><dd className="font-display text-3xl font-medium text-paper mt-1">{value}</dd></div>)}</dl></Detail>}
        <Detail title="Screenshots & media"><div className="grid gap-5 sm:grid-cols-2">{Array.from({ length: 5 }, (_, i) => { const shot = project.screenshots?.[i]; const label = shot?.label ?? `Screenshot ${String(i + 1).padStart(2, '0')}`; return <figure key={i} className={`overflow-hidden rounded-xl border border-line bg-tint ${i === 0 ? 'sm:col-span-2' : ''}`}><img src={sitePath(`/images/projects/${project.id}/screenshot-${String(i + 1).padStart(2, '0')}.jpg`)} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = shot?.src ?? sitePath(`/images/projects/${project.id}/cover-placeholder.svg`) }} alt={label + ' — ' + project.name} loading="lazy" className="max-h-[520px] w-full object-contain bg-[#0b0a0d]"/><figcaption className="px-4 py-3 text-sm text-muted">{label}</figcaption></figure> })}</div></Detail>
    </div>
  </Section>
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className="mb-4 font-display text-xl font-medium text-paper">{title}</h2><div className="text-base leading-relaxed text-muted">{children}</div></section>
}

const roles = [
  { title: 'Environment Artist Intern', place: 'Silo Entertainment', date: 'February 2026', work: ['Built a complete level for a first-person psychological horror game in Unreal Engine 5.', 'Created level blockouts and layouts, placed assets, and configured lighting.', 'Worked on environment detailing and spatial storytelling.', 'Collaborated with development and animation teams.'] },
  { title: 'Software Development Intern', place: 'College DLR Portal', work: ['Contributed to backend data management using Supabase and PostgreSQL.', 'Structured IT department timetable information from eight PDF sources.', 'Generated SQL seed data for multiple academic divisions.'] },
]
const skills = [
  { category: 'Programming', items: ['Python', 'Java', 'C', 'C#', 'JavaScript', 'TypeScript', 'SQL'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'HTML', 'CSS', 'Flutter', 'Dart'] },
  { category: 'Backend', items: ['FastAPI', 'Flask', 'REST APIs', 'Node.js'] },
  { category: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'RAG', 'Scikit-learn', 'XGBoost', 'ResNet50'] },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'] },
  { category: 'Game Development', items: ['Unity', 'Unreal Engine 5', 'Blender'] },
  { category: 'Tools', items: ['Docker', 'Git', 'GitHub', 'Postman'] },
]

function About() {
  return <>
    <Section id="about" label="05 / Profile" title="More than just writing code." intro="I explore the intersection of engineering and creativity — building software that solves problems and experiences that invite interaction.">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className={`${panel} p-6 sm:p-10`}>
          <h3 className="mb-8 font-display text-2xl font-medium text-paper">Professional experience</h3>
          <ol className="ml-2 border-l border-line">{roles.map(({ title, place, date, work }) => <li className="relative pb-10 pl-6 last:pb-0 before:absolute before:top-2 before:-left-[6px] before:size-[12px] before:rounded-full before:bg-signal" key={title}>
            <p className={`${mono} text-signal`}>{place}{date && ` / ${date}`}</p><h4 className="mt-2 font-display text-xl font-medium text-paper">{title}</h4>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-muted">{work.map(item => <li key={item}>{item}</li>)}</ul>
          </li>)}</ol>
        </div>
        <div className="grid gap-6">
          <div className={`${panel} p-6 sm:p-8`}><GraduationCap size={24} className="mb-4 text-signal" /><h3 className="font-display text-2xl font-medium text-paper">{education.degree}</h3><p className="mt-3 text-muted">{education.school}</p><p className="mt-4 font-mono text-sm text-signal">{education.years} · CGPA {education.grade}</p></div>
          <div className={`${panel} p-6 sm:p-8`}><h3 className="font-display text-xl font-medium text-paper">Certifications</h3><ul className="mt-4 divide-y divide-line">{certifications.map(([name, status]) => <li key={name} className="flex flex-wrap items-center justify-between gap-3 py-4 text-base text-muted"><span>{name}</span><span className="rounded-full border border-line bg-tint px-3 py-1 text-xs text-signal">{status}</span></li>)}</ul></div>
        </div>
      </div>
    </Section>
    
    <Section id="capabilities" label="Technical capabilities" title="Skills & technologies">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(({ category, items }) => <Reveal key={category}><div className={`${panel} p-6`}><h4 className="mb-4 font-display text-lg font-medium text-paper">{category}</h4><Tags items={items} /></div></Reveal>)}</div>
    </Section>
  </>
}

function Resume() {
  return <Section id="resume" label="06 / Résumé" title="The details, in one place." intro="For a current copy of my résumé, get in touch directly. I’d rather share the real document than a generated placeholder.">
    <div className={`${panel} max-w-3xl p-8 sm:p-10`}>
      <div className="flex items-start gap-5">
        <div className="grid size-14 shrink-0 place-items-center rounded-xl border border-line bg-tint text-signal"><FileText size={26} /></div>
        <div><h2 className="font-display text-2xl font-semibold text-paper">Résumé available on request</h2><p className="mt-3 max-w-xl leading-relaxed text-muted">I’m happy to share the latest version for software engineering, game development or AR/VR opportunities.</p><a className={`${primary} mt-6`} href={`mailto:${email}?subject=Resume%20request%20%E2%80%94%20Kaivalya%20Gharat`}>Request résumé <ArrowUpRight size={16} /></a></div>
      </div>
    </div>
  </Section>
}

function Contact() {
  return <Section id="contact" label="07 / Contact" title="Let's create something extraordinary." intro="I'm always interested in new projects, collaboration and interesting technical challenges.">
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className={`${panel} p-6 sm:p-10`}>
        <h3 className="mb-8 font-display text-2xl font-medium text-paper">Get in touch</h3>
        <ul className="space-y-6">
          <li className="flex items-center gap-4">
            <div className="grid size-12 place-items-center rounded-lg border border-line bg-tint text-signal"><Mail size={20} /></div>
            <div><p className={`${mono} text-muted`}>Email</p><a href={`mailto:${email}`} className="text-paper hover:text-signal transition-colors">{email}</a></div>
          </li>
          {social.map(({ name, href, icon: Icon }) => <li key={name} className="flex items-center gap-4">
            <div className="grid size-12 place-items-center rounded-lg border border-line bg-tint text-signal"><Icon size={20} /></div>
            <div><p className={`${mono} text-muted`}>{name}</p><a href={href} target="_blank" rel="noreferrer" className="text-paper hover:text-signal transition-colors">{href.replace('https://', '').replace('www.', '')}</a></div>
          </li>)}
        </ul>
      </div>
      <div className={`${panel} p-6 sm:p-10 flex flex-col justify-center`}>
        <div className="text-center">
          <p className={`${mono} text-signal mb-4`}>AVAILABLE FOR WORK</p>
          <p className="font-display text-3xl font-medium text-paper mb-6">Open to opportunities</p>
          <a className={primary} href={`mailto:${email}`}>Send a message <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </div>
  </Section>
}

function App() {
  const [active, setActive] = useState(() => { const current = window.location.pathname.startsWith(basePath) ? (window.location.pathname.slice(basePath.length) || '/') : window.location.pathname; if (current.startsWith('/software')) return 'software'; if (current.startsWith('/game-development')) return 'games'; if (current.startsWith('/ar-vr')) return 'xr'; if (current.startsWith('/about') || current.startsWith('/resume')) return 'about'; if (current.startsWith('/contact')) return 'contact'; return 'home' })
  const path = window.location.pathname.startsWith(basePath) ? (window.location.pathname.slice(basePath.length) || '/') : window.location.pathname
  const detailArea = path.startsWith('/software/') ? 'software' : path.startsWith('/game-development/') ? 'games' : path.startsWith('/ar-vr/') ? 'xr' : ''
  const selectedProject = detailArea ? projects.find(project => path === projectUrl(project, detailArea)) : undefined

  useEffect(() => {
    const path = window.location.pathname.startsWith(basePath) ? (window.location.pathname.slice(basePath.length) || '/') : window.location.pathname
    if (path.startsWith('/software')) setActive('software')
    else if (path.startsWith('/game-development')) setActive('games')
    else if (path.startsWith('/ar-vr')) setActive('xr')
    else if (path.startsWith('/about') || path.startsWith('/resume')) setActive('about')
    else if (path.startsWith('/contact')) setActive('contact')
    else setActive('home')
  }, [])

  return (
    <div className="min-h-screen bg-ink text-paper">
      <MainScene initialSection={active === 'games' ? 'games' : active === 'xr' ? 'xr' : active === 'software' ? 'software' : active === 'contact' ? 'contact' : active === 'about' ? 'about' : 'intro'} />
      <Header active={active} />
      <main className="relative z-[2]">
        {selectedProject && <ProjectPage project={selectedProject} area={detailArea} />}
        {!selectedProject && active === 'home' && <><CinematicHero /><ScrollPortfolio /></>}
        {!selectedProject && active === 'software' && <><Section id="software" label="01 / Software Engineering" title="Building intelligent applications, scalable systems and AI-powered solutions." intro="From cybersecurity tools to machine learning pipelines, I build software that solves real problems.">
          <div className="grid gap-6 sm:grid-cols-2">{projects.filter(p => p.group === 'software').map((project, i) => <ProjectCard key={project.id} project={project} index={i} area="software" />)}</div>
        </Section></>}
        {!selectedProject && active === 'games' && <><Section id="games" label="02 / Game Development" title="Creating interactive worlds, gameplay systems and immersive experiences." intro="From 2D arcade games to 3D simulations, I design and build gameplay mechanics that engage players.">
          <div className="grid gap-6 sm:grid-cols-2">{projects.filter(p => p.group === 'games').map((project, i) => <ProjectCard key={project.id} project={project} index={i} area="games" cinematic />)}</div>
        </Section></>}
        {!selectedProject && active === 'xr' && <><Section id="xr" label="03 / AR/VR Development" title="Building spatial experiences for immersive technology." intro="Exploring the intersection of virtual and physical reality through mixed reality prototypes.">
          <div className="grid gap-6 sm:grid-cols-2">{projects.filter(p => p.group === 'xr').map((project, i) => <ProjectCard key={project.id} project={project} index={i} area="xr" cinematic />)}</div>
        </Section></>}
        {!selectedProject && active === 'about' && (path.startsWith('/resume') ? <Resume /> : <About />)}
        {!selectedProject && active === 'contact' && <Contact />}
      </main>
    </div>
  )
}

export default App