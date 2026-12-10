import { useEffect, useRef } from 'react'
import type { MouseEventHandler, ReactNode } from 'react'
import { gsap, reduced } from '../lib/motion'
import './Button.css'

/**
 * Pill button. Hover: smooth scale to 1.2 + a light magnetic pull. Press: dips and springs back.
 * variant: primary (sun) · accent (coral) · chat (grass, WhatsApp) · buy (vermilion, buy buttons ONLY) · ghost · cream
 */
interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'accent' | 'chat' | 'buy' | 'ghost' | 'cream'
  size?: 'l' | 'm'
  arrow?: boolean
  onClick?: MouseEventHandler<HTMLElement>
  href?: string
  external?: boolean
  type?: 'button' | 'submit'
  className?: string
}

export default function Button({ children, variant = 'primary', size = 'l', arrow = true, onClick, href, external = false, type = 'button', className = '' }: ButtonProps) {
  const el = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = el.current
    if (!node || reduced() || !window.matchMedia('(hover: hover)').matches) return
    const xTo = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'power3.out' })
    const scaleTo = (s: number, d = 0.55, ease = 'power3.out') => gsap.to(node, { scale: s, duration: d, ease, overwrite: 'auto' })
    const enter = () => { node.style.zIndex = '5'; scaleTo(1.18) }
    const move = (e: PointerEvent) => {
      const r = node.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * 0.12)
      yTo((e.clientY - (r.top + r.height / 2)) * 0.16)
    }
    const leave = () => { xTo(0); yTo(0); scaleTo(1); node.style.zIndex = '' }
    const down = () => scaleTo(1.08, 0.18, 'power2.out')
    const up = () => scaleTo(1.18, 0.7, 'elastic.out(1, 0.5)')
    node.addEventListener('pointerenter', enter)
    node.addEventListener('pointermove', move)
    node.addEventListener('pointerleave', leave)
    node.addEventListener('pointerdown', down)
    node.addEventListener('pointerup', up)
    return () => {
      node.removeEventListener('pointerenter', enter)
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerleave', leave)
      node.removeEventListener('pointerdown', down)
      node.removeEventListener('pointerup', up)
      gsap.killTweensOf(node)
    }
  }, [])

  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
    </>
  )
  const cls = `btn btn--${variant} btn--${size} ${className}`
  return href
    ? <a ref={(n) => { el.current = n }} href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
    : <button ref={(n) => { el.current = n }} type={type} onClick={onClick} className={cls}>{inner}</button>
}
