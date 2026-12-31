import { useId } from 'react'

const tau = Math.PI * 2
function vertex(t: number, v: number) {
  const radius = 161 + 14 * Math.cos(3 * t)
  const width = v * (67 + 12 * Math.sin(2 * t + .6))
  const twist = 1.5 * t + .45
  const x = (radius + width * Math.cos(twist)) * Math.cos(t)
  const y = (radius + width * Math.cos(twist)) * Math.sin(t)
  const z = width * Math.sin(twist) + 21 * Math.sin(2 * t)
  const depth = y * .68 + z * .73
  const tilt = y * .73 - z * .68
  const p = 1.14 / (1 - depth / 750)
  return `${(307 + (x * .92 + tilt * .39) * p).toFixed(2)},${(245 + (-x * .39 + tilt * .92) * p).toFixed(2)}`
}

const filaments = Array.from({ length: 48 }, (_, i) => {
  const v = (i / 47) * 2 - 1
  return `M${Array.from({ length: 181 }, (_, j) => vertex(j / 180 * tau * 2, v)).join('L')}Z`
})
const cross = Array.from({ length: 105 }, (_, i) => `M${vertex(i / 105 * tau, -1)}L${vertex(i / 105 * tau, 1)}`)
const stars = Array.from({ length: 62 }, (_, i) => [24 + (i * 113.73) % 558, 44 + (i * 61.91) % 410, i % 9 === 0 ? 1.5 : .65])

export function HeroArtwork() {
  return <div className="relative mx-auto w-full max-w-[610px] select-none" aria-hidden="true">
    <svg viewBox="0 0 610 500" className="block w-full overflow-visible" fill="none">
      <defs>
        <linearGradient id="ribbon" x1="89" y1="428" x2="484" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#222061" /><stop offset=".24" stopColor="#8660ff" /><stop offset=".44" stopColor="#c1a7ff" /><stop offset=".56" stopColor="#5547ce" /><stop offset=".72" stopColor="#548dfa" /><stop offset=".87" stopColor="#82efff" /><stop offset="1" stopColor="#6351e0" />
        </linearGradient>
        <radialGradient id="atmosphere"><stop stopColor="#433496" stopOpacity=".52" /><stop offset=".54" stopColor="#2e245c" stopOpacity=".35" /><stop offset="1" stopColor="#17132b" stopOpacity="0" /></radialGradient>
        <radialGradient id="blue-glow"><stop stopColor="#2886cb" stopOpacity=".34" /><stop offset="1" stopColor="#2886cb" stopOpacity="0" /></radialGradient>
        <filter id="bloom"><feGaussianBlur stdDeviation="7" /></filter>
        <pattern id="dot-matrix" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#5c608b" opacity=".55" /></pattern>
        <radialGradient id="fade-dots"><stop stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></radialGradient>
        <mask id="dots-mask"><ellipse cx="308" cy="251" rx="330" ry="267" fill="url(#fade-dots)" /></mask>
      </defs>
      <ellipse cx="300" cy="248" rx="310" ry="247" fill="url(#atmosphere)" />
      <ellipse cx="437" cy="155" rx="162" ry="144" fill="url(#blue-glow)" />
      <path d="M0 0h610v500H0z" fill="url(#dot-matrix)" mask="url(#dots-mask)" />
      <g stroke="#666ba1" strokeWidth=".8" opacity=".5">
        <path strokeDasharray="3 7" d="M306 49v397M56 245h499" />
        <circle cx="306" cy="245" r="193" strokeDasharray="3 6" />
        <circle cx="306" cy="245" r="216" opacity=".5" />
        <ellipse cx="306" cy="245" rx="247" ry="112" transform="rotate(-26 306 245)" />
        <path d="M34 69V54h15m511 0h15v15M34 423v15h15m511 0h15v-15" />
        <path d="M74 144h56l27 27M449 329l28 28h62M122 371h46l16-15M460 111l20-20h56" />
      </g>
      {stars.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? '#8bceff' : '#a294f4'} opacity={i % 9 === 0 ? '.85' : '.4'} />)}
      <g className="origin-center animate-float motion-reduce:animate-none">
        <g stroke="url(#ribbon)" strokeWidth="3" opacity=".6" filter="url(#bloom)">{filaments.filter((_, i) => i % 4 === 0).map(d => <path key={d} d={d} />)}</g>
        <g stroke="url(#ribbon)" strokeWidth=".64">{filaments.map((d, i) => <path key={d} d={d} opacity={i % 6 === 0 ? .96 : .52} />)}</g>
        <g stroke="url(#ribbon)" strokeWidth=".55" opacity=".45">{cross.map(d => <path key={d} d={d} />)}</g>
      </g>
      <g fill="#a4e5ff">
        <circle cx="74" cy="144" r="2.3" /><circle cx="539" cy="357" r="2.3" /><circle cx="536" cy="91" r="2.3" /><circle cx="122" cy="371" r="2.3" />
      </g>
    </svg>
    <div className="absolute top-[5%] left-[6%] flex items-center gap-2 font-mono text-xs tracking-wider text-signal"><span className="size-1.5 rounded-full bg-signal shadow-[0_0_10px_#b9a7ff]" /> FIG. 01</div>
    <div className="absolute right-[6%] bottom-[5%] text-right font-mono text-xs tracking-wider text-muted">SYSTEMS IN MOTION<br /><span className="text-signal">PARAMETRIC STUDY / 01</span></div>
  </div>
}

export function Pattern({ kind = 'software', index = 0 }: { kind?: 'software' | 'games' | 'xr'; index?: number }) {
  const grid = useId()
  const light = useId()
  const color = kind === 'software' ? '#73dfff' : kind === 'games' ? '#b295ff' : '#8fa7ff'
  return <svg aria-hidden="true" viewBox="0 0 500 230" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none">
    <defs>
      <pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke={color} opacity=".15" /></pattern>
      <radialGradient id={light} cx="70%" cy="50%"><stop stopColor={color} stopOpacity=".25" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
    </defs>
    <path d="M0 0h500v230H0z" fill={`url(#${grid})`} opacity=".65" />
    <path d="M0 0h500v230H0z" fill={`url(#${light})`} />
    <g stroke={color} strokeWidth=".8" transform={`translate(${index % 2 ? 319 : 366} 115) rotate(${index * 13 - 13})`}>
      {Array.from({ length: kind === 'software' ? 13 : 11 }, (_, i) => {
        const s = 96 - i * 6.5
        return kind === 'software'
          ? <rect key={i} x={-s} y={-s * .72} width={s * 2} height={s * 1.44} rx="3" transform={`rotate(${i * 5})`} opacity={.24 + i * .031} />
          : <ellipse key={i} rx="125" ry={17 + i * 5} transform={`rotate(${i * 17})`} opacity={.25 + i * .025} />
      })}
      <circle r="4" fill={color} opacity=".87" /><circle r="112" strokeDasharray="2 7" opacity=".36" />
    </g>
  </svg>
}
