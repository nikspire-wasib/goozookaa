import type { CSSProperties } from 'react'

/** A stacking-ring toy seen from the top, drawn in the brand's outline style. Spins nicely. */
export default function RingToy({ size = 260, className = '', style }: { size?: number | string; className?: string; style?: CSSProperties }) {
  const rings: [r: number, c: string][] = [[146, 'var(--coral)'], [118, 'var(--sun)'], [90, 'var(--grass)'], [62, 'var(--sky)']]
  const beads = Array.from({ length: 12 }, (_, i) => i)
  return (
    <svg className={className} style={{ width: size, height: size, ...style }} viewBox="0 0 340 340" aria-hidden="true">
      <circle cx="180" cy="180" r="152" fill="var(--ink)" />
      {rings.map(([r, c]) => (
        <circle key={r} cx="170" cy="170" r={r} fill={c} stroke="var(--ink)" strokeWidth="6" />
      ))}
      {beads.map((i) => {
        const a = (i / 12) * Math.PI * 2
        return <circle key={i} cx={170 + Math.cos(a) * 132} cy={170 + Math.sin(a) * 132} r="6" fill="var(--ink)" opacity={i % 3 ? 0.25 : 0.7} />
      })}
      <path d="M100 216 A80 80 0 0 1 104 120" fill="none" stroke="var(--white)" strokeWidth="9" strokeLinecap="round" opacity=".8" />
      <circle cx="170" cy="170" r="32" fill="var(--teal)" stroke="var(--ink)" strokeWidth="6" />
      <circle cx="160" cy="160" r="9" fill="var(--white)" opacity=".9" />
    </svg>
  )
}
