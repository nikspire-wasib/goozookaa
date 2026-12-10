import { useEffect, useRef } from 'react'
import type { CSSProperties, RefObject } from 'react'
import { onPointer } from '../lib/pointer'

/**
 * Round Goozookaa eye: Night Teal rim, white, big pupil with a glint. Follows the pointer.
 * Props: size, follow, look ({x,y} in -1..1 when follow is false), state, target (ref to look at)
 */
interface EyeProps {
  size?: number | string
  follow?: boolean
  look?: { x: number; y: number }
  state?: 'open' | 'squint' | 'happy'
  target?: RefObject<Element | null>
  className?: string
  style?: CSSProperties
}

export default function Eye({ size = 120, follow = true, look = { x: 0.55, y: -0.55 }, state = 'open', target, className = '', style }: EyeProps) {
  const pupil = useRef<SVGGElement>(null)
  const root = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (state === 'happy') return
    const MAX = 13
    const set = (x: number, y: number) => pupil.current && pupil.current.setAttribute('transform', `translate(${x} ${y})`)
    if (!follow && !target) { set(look.x * MAX, look.y * MAX); return }
    return onPointer((p) => {
      const el = root.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      let tx = p.x, ty = p.y
      if (target && target.current) {
        const t = target.current.getBoundingClientRect()
        tx = t.left + t.width / 2; ty = t.top + t.height / 2
      }
      const dx = tx - cx, dy = ty - cy
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 220)
      set((dx / d) * MAX * k, (dy / d) * MAX * k)
    })
  }, [follow, target, state, look.x, look.y])

  const s = typeof size === 'number' ? `${size}px` : size
  return (
    <svg ref={root} className={`eye ${className}`} viewBox="0 0 100 100" style={{ width: s, height: s, overflow: 'visible', ...style }} aria-hidden="true">
      {state === 'happy' ? (
        <path d="M14 64 C26 26 74 26 86 64" fill="none" stroke="var(--ink)" strokeWidth="13" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="50" cy="50" r="50" fill="var(--ink)" />
          <circle cx="50" cy="50" r="39" fill="var(--white)" />
          <g ref={pupil} style={{ transition: 'transform .08s linear' }}>
            <circle cx="50" cy="50" r="24" fill="var(--ink)" />
            <circle cx="58" cy="42" r="6.5" fill="var(--white)" />
          </g>
          {state === 'squint' && <path d="M11 46 H89 A39 39 0 0 0 11 46 Z" fill="var(--ink)" />}
        </>
      )}
    </svg>
  )
}
