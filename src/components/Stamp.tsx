import { useId } from 'react'
import type { CSSProperties } from 'react'

/** "Checked by Goozookaa ✓" stamp, drawn in SVG. */
export default function Stamp({ size = 260, className = '', style }: { size?: number | string; className?: string; style?: CSSProperties }) {
  const id = `stamp-${useId().replace(/:/g, '')}`
  return (
    <svg className={className} style={{ width: size, height: size, ...style }} viewBox="0 0 340 340" role="img" aria-label="Checked by Goozookaa">
      <circle cx="180" cy="180" r="152" fill="var(--ink)" />
      <circle cx="170" cy="170" r="152" fill="var(--sun)" stroke="var(--ink)" strokeWidth="8" />
      <circle cx="170" cy="170" r="96" fill="var(--white)" stroke="var(--ink)" strokeWidth="6" />
      <defs><path id={id} d="M170 170 m-122 0 a122 122 0 1 1 244 0 a122 122 0 1 1 -244 0" /></defs>
      <text fill="var(--ink)" style={{ font: '800 30px var(--display)', letterSpacing: '2.4px' }}>
        <textPath href={`#${id}`}>CHECKED BY GOOZOOKAA ✓ CHECKED BY GOOZOOKAA ✓</textPath>
      </text>
      <path d="M120 174 L156 210 L224 136" fill="none" stroke="var(--ink)" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M120 174 L156 210 L224 136" fill="none" stroke="var(--grass)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
