import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactElement, RefObject } from 'react'
import { onPointer } from '../lib/pointer'

/**
 * Goozoo, the mascot (interim drawing until the master mascot file is ready): just the face.
 * Big eyes that follow the cursor, coral cheeks, a small smile. One line weight everywhere.
 * Props: width, mood ('happy'|'curious'|'think'|'wow'|'excited'|'sleepy'), follow, target (ref)
 */
export type Mood = 'happy' | 'curious' | 'think' | 'wow' | 'excited' | 'sleepy'
type Point = [x: number, y: number]
const EYES: Point[] = [[128, 110], [272, 110]]
const W = 14

interface FaceProps {
  width?: number | string
  mood?: Mood
  follow?: boolean
  target?: RefObject<Element | null>
  className?: string
  style?: CSSProperties
}

export default function Face({ width = 240, mood = 'happy', follow = true, target, className = '', style }: FaceProps) {
  const svg = useRef<SVGSVGElement>(null)
  const pupils = useRef<(SVGGElement | null)[]>([])

  useEffect(() => {
    if (mood === 'think') return
    const MAX = 20
    const place = (fx: number, fy: number) => pupils.current.forEach((g) => g && g.setAttribute('transform', `translate(${fx} ${fy})`))
    if (!follow && !target) { place(MAX * 0.55, -MAX * 0.55); return }
    return onPointer((p) => {
      const el = svg.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.32
      let tx = p.x, ty = p.y
      if (target && target.current) {
        const t = target.current.getBoundingClientRect()
        tx = t.left + t.width / 2; ty = t.top + t.height / 2
      }
      const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 260)
      place((dx / d) * MAX * k, (dy / d) * MAX * k)
    })
  }, [mood, follow, target])

  const big = mood === 'wow' || mood === 'excited'
  const eyeOpen = (i: number, [x, y]: Point) => (
    <g key={i}>
      <circle cx={x} cy={y} r={big ? 78 : 70} fill="var(--ink)" />
      <circle cx={x} cy={y} r={big ? 63 : 56} fill="var(--white)" />
      <g ref={(el) => { pupils.current[i] = el }} style={{ transition: 'transform .08s linear' }}>
        <circle cx={x} cy={y} r={big ? 38 : 33} fill="var(--ink)" />
        <circle cx={x + 11} cy={y - 11} r={10} fill="var(--white)" />
      </g>
      {mood === 'sleepy' && <path d={`M${x - 57} ${y - 4} A57 57 0 0 1 ${x + 57} ${y - 4} Z`} fill="var(--ink)" />}
    </g>
  )
  const eyeHappy = (i: number, [x, y]: Point) => (
    <path key={i} d={`M${x - 50} ${y + 18} C${x - 34} ${y - 34} ${x + 34} ${y - 34} ${x + 50} ${y + 18}`} fill="none" stroke="var(--ink)" strokeWidth={W + 4} strokeLinecap="round" />
  )

  const brows = ({
    curious: [<rect key="b1" x="84" y="0" width="84" height={W} rx={W / 2} fill="var(--ink)" />, <rect key="b2" x="232" y="-8" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(-10 274 0)" />],
    excited: [<rect key="b1" x="86" y="-14" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(-8 128 -8)" />, <rect key="b2" x="230" y="-14" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(8 272 -8)" />],
  } as Partial<Record<Mood, ReactElement[]>>)[mood]

  const mouth = ({
    wow: <ellipse cx="200" cy="262" rx="24" ry="30" fill="var(--ink)" />,
    sleepy: <path d="M178 258 H222" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" />,
    curious: <path d="M176 254 C186 272 200 272 200 252 C200 272 214 272 224 254" fill="none" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />,
    think: <path d="M182 258 C192 270 208 270 218 258" fill="none" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" />,
  } as Partial<Record<Mood, ReactElement>>)[mood] || (
    <g>
      <path d="M152 236 C164 300 236 300 248 236 Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth={W} strokeLinejoin="round" />
      <path d="M176 270 C186 252 214 252 224 270 C214 284 186 284 176 270 Z" fill="var(--coral)" />
    </g>
  )

  return (
    <svg ref={svg} className={`face ${className}`} viewBox="0 -30 400 340" style={{ width, height: 'auto', overflow: 'visible', ...style }} aria-hidden="true">
      {brows}
      {EYES.map((e, i) => (mood === 'think' ? eyeHappy(i, e) : eyeOpen(i, e)))}
      <circle cx="62" cy="226" r="30" fill="var(--coral)" opacity=".85" />
      <circle cx="338" cy="226" r="30" fill="var(--coral)" opacity=".85" />
      {mouth}
    </svg>
  )
}
